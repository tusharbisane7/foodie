
'use client';

import React, {
  useState,
  useMemo,
  useRef,
  useEffect,
} from 'react';

import {
  Plus,
  Minus,
  Trash2,
  Utensils,
  X,
  CheckCircle2,
  GripVertical,
  RotateCcw,
  Sparkles,
  Search,
  ZoomIn,
  ZoomOut,
  Box,
  LayoutGrid,
  ArrowRight,
  ShoppingBag,
  Move,
  Maximize,
} from 'lucide-react';

import {
  TABLE_CATEGORIES,
  TABLE_ITEMS,
} from '@/data/tableMenu';

import { formatUSD } from '@/lib/format';
import SafeImage from '@/components/ui/SafeImage';

import './SetYourOwnTable.css';

// =====================================================
// CONFIGURATION
// =====================================================

const MAX_VISIBLE_PLATES = 19;
const TAX_RATE = 0.08;

const DEFAULT_TILT = {
  rx: 30,
  ry: 0,
};

// =====================================================
// INTELLIGENT PLATE ARRANGEMENT
// =====================================================

function createPlateLayout(count) {
  if (!count) return [];

  if (count === 1) {
    return [{ x: 50, y: 50 }];
  }

  const positions = [];

  function addRing(number, radius, offset = -90) {
    for (let i = 0; i < number; i++) {
      const angle =
        ((360 / number) * i + offset) *
        (Math.PI / 180);

      positions.push({
        x: 50 + Math.cos(angle) * radius,
        y: 50 + Math.sin(angle) * radius,
      });
    }
  }

  // Two to six plates.

  if (count <= 6) {
    addRing(count, count === 2 ? 23 : 29);
    return positions;
  }

  // Seven to nine plates.

  if (count <= 9) {
    positions.push({ x: 50, y: 50 });

    addRing(count - 1, 33);

    return positions;
  }

  // Larger arrangements:
  // One central plate, six inner plates,
  // and up to twelve outer plates.

  positions.push({ x: 50, y: 50 });

  addRing(6, 19);

  addRing(count - 7, 37, -75);

  return positions;
}

// =====================================================
// RESPONSIVE PLATE SIZING
// =====================================================

function getPlateSize(count) {
  if (count === 1) return 43;
  if (count === 2) return 34;
  if (count <= 4) return 30;
  if (count <= 6) return 26;
  if (count <= 9) return 21;

  return 15.5;
}

// =====================================================
// CLAMP PLATE INSIDE TABLE
// =====================================================

function clampPosition(position, plateSize) {
  const dx = position.x - 50;
  const dy = position.y - 50;

  const distance = Math.hypot(dx, dy);

  const maxRadius = 48 - plateSize / 2;

  if (distance > maxRadius) {
    const scale = maxRadius / distance;

    return {
      x: 50 + dx * scale,
      y: 50 + dy * scale,
    };
  }

  return position;
}

// =====================================================
// COLLISION DETECTION
// =====================================================

function findSafePosition(
  target,
  plateId,
  positions,
  plateSize
) {
  const minimumDistance = plateSize + 1;

  const isAvailable = (point) =>
    Object.entries(positions).every(
      ([id, position]) => {
        if (id === plateId) return true;

        return (
          Math.hypot(
            point.x - position.x,
            point.y - position.y
          ) >= minimumDistance
        );
      }
    );

  const initial = clampPosition(
    target,
    plateSize
  );

  if (isAvailable(initial)) {
    return initial;
  }

  // Search surrounding positions for a free space.

  for (let radius = 3; radius <= 90; radius += 3) {
    for (let angle = 0; angle < 360; angle += 15) {
      const radians = angle * Math.PI / 180;

      const candidate = clampPosition(
        {
          x: target.x + Math.cos(radians) * radius,
          y: target.y + Math.sin(radians) * radius,
        },
        plateSize
      );

      if (isAvailable(candidate)) {
        return candidate;
      }
    }
  }

  return null;
}

// =====================================================
// REALISTIC STEAM COMPONENT
// =====================================================

function PlateSteam() {
  return (
    <div
      className="table3d-steam-container"
      aria-hidden="true"
    >
      {[0, 1, 2].map((index) => (
        <svg
          key={index}
          viewBox="0 0 24 65"
          className={`table3d-steam-wisp steam-wisp-${index}`}
          style={{
            '--steam-delay': `${index * 0.8}s`,
          }}
        >
          <path
            d="
              M12 63
              C2 51, 22 43, 12 31
              S3 13, 13 2
            "
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </div>
  );
}

// =====================================================
// RESTAURANT CHAIR
// =====================================================

function DiningChair({ angle }) {
  return (
    <div
      className="table3d-chair-position"
      style={{
        '--chair-angle': `${angle}deg`,
      }}
      aria-hidden="true"
    >
      <div className="table3d-chair">
        <span className="table3d-chair-back" />

        <span className="table3d-chair-seat" />

        <span className="table3d-chair-frame" />
      </div>
    </div>
  );
}

// =====================================================
// PORCELAIN FOOD PLATE
// =====================================================

function FoodPlate({
  plate,
  position,
  size,
  selected,
  onSelect,
  onRemove,
  onDragStart,
  onDragEnd,
}) {
  const isHot =
    plate.hot !== false &&
    !/drink|beverage|dessert|salad|cocktail|ice cream/i.test(
      plate.category || ''
    );

  return (
    <div
      className={`table3d-food-plate ${
        selected ? 'is-selected' : ''
      }`}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        width: `${size}%`,
        '--plate-delay': `${
          (plate.index % 8) * 45
        }ms`,
      }}
      draggable
      onDragStart={(event) =>
        onDragStart(event, plate.plateId)
      }
      onDragEnd={onDragEnd}
    >
      <button
        type="button"
        className="table3d-plate-button"
        onClick={() => onSelect(plate.plateId)}
        aria-label={`Select ${plate.name}, plate ${
          plate.index + 1
        }`}
        aria-pressed={selected}
      >
        <span className="table3d-plate-shadow" />

        <span className="table3d-porcelain">
          <span className="table3d-porcelain-inner">
            <SafeImage
              src={plate.image}
              alt={plate.name}
              className="table3d-food-image"
            />
          </span>
        </span>

        {isHot && <PlateSteam />}
      </button>

      {selected && (
        <>
          <div className="table3d-plate-tooltip">
            {plate.name}
          </div>

          <button
            type="button"
            className="table3d-remove-plate"
            aria-label={`Remove ${plate.name}`}
            onClick={(event) => {
              event.stopPropagation();
              onRemove(plate.id);
            }}
          >
            <X size={12} />
          </button>
        </>
      )}
    </div>
  );
}

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function SetYourOwnTable({
  tableCart = {},
  onAddItem,
  onUpdateQty,
}) {
  const [activeCategory, setActiveCategory] =
    useState(TABLE_CATEGORIES[0]?.id || 'Dim Sum');

  const [search, setSearch] = useState('');

  const [selectedPlateId, setSelectedPlateId] =
    useState(null);

  const [customPositions, setCustomPositions] =
    useState({});

  const [draggingDishId, setDraggingDishId] =
    useState(null);

  const [isDragOver, setIsDragOver] =
    useState(false);

  const [viewMode, setViewMode] =
    useState('3d');

  const [zoom, setZoom] = useState(1);

  const [confirmation, setConfirmation] =
    useState('');

  const [notice, setNotice] = useState('');

  const tableRef = useRef(null);
  const sceneRef = useRef(null);
  const viewportRef = useRef(null);

  const dragPayloadRef = useRef(null);

  // ===================================================
  // CART ITEMS
  // ===================================================

  const selectedTableItems = useMemo(() => {
    return Object.entries(tableCart)
      .map(([id, quantity]) => {
        const item = TABLE_ITEMS.find(
          (dish) => String(dish.id) === String(id)
        );

        const qty = Math.max(
          0,
          Math.floor(Number(quantity) || 0)
        );

        return item && qty > 0
          ? { ...item, qty }
          : null;
      })
      .filter(Boolean);
  }, [tableCart]);

  const totalPlateCount = useMemo(
    () =>
      selectedTableItems.reduce(
        (sum, item) => sum + item.qty,
        0
      ),
    [selectedTableItems]
  );

  // ===================================================
  // CREATE INDIVIDUAL PLATES FOR EACH QUANTITY
  // ===================================================

  const plates = useMemo(() => {
    const result = [];

    for (const item of selectedTableItems) {
      for (let index = 0; index < item.qty; index++) {
        if (result.length >= MAX_VISIBLE_PLATES) {
          return result;
        }

        result.push({
          ...item,
          index,
          plateId: `${item.id}-${index}`,
        });
      }
    }

    return result;
  }, [selectedTableItems]);

  const plateSize = getPlateSize(plates.length);

  const layoutSignature = JSON.stringify(
    plates.map((plate) => plate.plateId)
  );

  // Automatically rearrange whenever quantities change.

  useEffect(() => {
    setCustomPositions({});
    setSelectedPlateId(null);
    setConfirmation('');
    setNotice('');
  }, [layoutSignature, totalPlateCount]);

  // ===================================================
  // AUTOMATIC POSITIONS
  // ===================================================

  const platePositions = useMemo(() => {
    const defaults = createPlateLayout(
      plates.length
    );

    return Object.fromEntries(
      plates.map((plate, index) => [
        plate.plateId,
        customPositions[plate.plateId] ||
          defaults[index],
      ])
    );
  }, [plates, customPositions]);

  // ===================================================
  // MENU FILTERING
  // ===================================================

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return TABLE_ITEMS.filter((item) => {
      const categoryMatch =
        activeCategory === 'all' ||
        item.category === activeCategory;

      const searchMatch =
        !query ||
        `${item.name} ${item.desc || ''}`
          .toLowerCase()
          .includes(query);

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  // ===================================================
  // BILL CALCULATIONS
  // ===================================================

  const subtotal = selectedTableItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const tax = subtotal * TAX_RATE;

  const total = subtotal + tax;

  // ===================================================
  // ADD / REMOVE ITEMS
  // ===================================================

  function handleAddDish(id) {
    if (!TABLE_ITEMS.some(
      (item) => String(item.id) === String(id)
    )) return;

    setConfirmation('');
    setNotice('');

    onAddItem(id);
  }

  function handleUpdateQty(id, change) {
    setConfirmation('');
    setNotice('');

    onUpdateQty(id, change);
  }

  function handleRemoveDish(id) {
    handleUpdateQty(id, -1);
  }

  // ===================================================
  // RESET AUTOMATIC LAYOUT
  // ===================================================

  function handleAutoArrange() {
    setCustomPositions({});
    setSelectedPlateId(null);
    setNotice('Table arrangement refreshed.');
  }

  // ===================================================
  // POINTER CONTROLLED 3D CAMERA
  // ===================================================

  function handlePointerMove(event) {
    if (
      viewMode !== '3d' ||
      isDragOver ||
      dragPayloadRef.current ||
      event.pointerType !== 'mouse'
    ) {
      return;
    }

    const scene = sceneRef.current;
    const viewport = viewportRef.current;

    if (!scene || !viewport) return;

    const rect =
      viewport.getBoundingClientRect();

    const x =
      ((event.clientX - rect.left) /
        rect.width - 0.5) * 2;

    const y =
      ((event.clientY - rect.top) /
        rect.height - 0.5) * 2;

    scene.style.setProperty(
      '--rotate-x',
      `${DEFAULT_TILT.rx - y * 9}deg`
    );

    scene.style.setProperty(
      '--rotate-y',
      `${x * 10}deg`
    );
  }

  function resetTilt() {
    const scene = sceneRef.current;

    if (!scene) return;

    scene.style.setProperty(
      '--rotate-x',
      viewMode === '3d' ? '30deg' : '0deg'
    );

    scene.style.setProperty(
      '--rotate-y',
      '0deg'
    );
  }

  function changeView(mode) {
    setViewMode(mode);

    sceneRef.current?.style.setProperty(
      '--rotate-x',
      mode === '3d' ? '30deg' : '0deg'
    );

    sceneRef.current?.style.setProperty(
      '--rotate-y',
      '0deg'
    );
  }

  // ===================================================
  // ZOOM CONTROLS
  // ===================================================

  function handleZoom(change) {
    setZoom((previous) =>
      Math.min(
        1.3,
        Math.max(
          0.75,
          Number((previous + change).toFixed(2))
        )
      )
    );
  }

  function resetCamera() {
    setZoom(1);
    changeView('3d');
  }

  // ===================================================
  // DRAG MENU ITEM
  // ===================================================

  function handleDishDragStart(event, id) {
    const payload = {
      type: 'menu-dish',
      id,
    };

    dragPayloadRef.current = payload;

    setDraggingDishId(id);

    event.dataTransfer.setData(
      'text/plain',
      JSON.stringify(payload)
    );

    event.dataTransfer.effectAllowed = 'copy';

    // Use a flat view during dragging for accuracy.

    sceneRef.current?.classList.add(
      'table3d-drag-camera'
    );
  }

  // ===================================================
  // DRAG EXISTING PLATE
  // ===================================================

  function handlePlateDragStart(event, plateId) {
    event.stopPropagation();

    const payload = {
      type: 'table-plate',
      id: plateId,
    };

    dragPayloadRef.current = payload;

    event.dataTransfer.setData(
      'text/plain',
      JSON.stringify(payload)
    );

    event.dataTransfer.effectAllowed = 'move';

    setSelectedPlateId(plateId);

    sceneRef.current?.classList.add(
      'table3d-drag-camera'
    );
  }

  function handleDragEnd() {
    dragPayloadRef.current = null;

    setDraggingDishId(null);
    setIsDragOver(false);

    sceneRef.current?.classList.remove(
      'table3d-drag-camera'
    );

    resetTilt();
  }

  // ===================================================
  // TABLE DROP EVENTS
  // ===================================================

  function handleDragOver(event) {
    if (!dragPayloadRef.current) return;

    event.preventDefault();

    event.dataTransfer.dropEffect =
      dragPayloadRef.current.type === 'table-plate'
        ? 'move'
        : 'copy';

    setIsDragOver(true);
  }

  function handleDragLeave(event) {
    if (
      !event.currentTarget.contains(
        event.relatedTarget
      )
    ) {
      setIsDragOver(false);
    }
  }

  function getDropPosition(clientX, clientY) {
    const rect =
      tableRef.current?.getBoundingClientRect();

    if (!rect) {
      return { x: 50, y: 50 };
    }

    return {
      x: ((clientX - rect.left) / rect.width) * 100,

      y: ((clientY - rect.top) / rect.height) * 100,
    };
  }

  function handleDrop(event) {
    event.preventDefault();

    const payload = dragPayloadRef.current;

    if (!payload) {
      handleDragEnd();
      return;
    }

    if (payload.type === 'menu-dish') {
      // Newly added food is automatically arranged.

      handleAddDish(payload.id);
    }

    if (payload.type === 'table-plate') {
      const exists = plates.some(
        (plate) => plate.plateId === payload.id
      );

      if (exists) {
        const target = getDropPosition(
          event.clientX,
          event.clientY
        );

        const safePosition = findSafePosition(
          target,
          payload.id,
          platePositions,
          plateSize
        );

        if (safePosition) {
          setCustomPositions((previous) => ({
            ...previous,
            [payload.id]: safePosition,
          }));

          setNotice('');
        } else {
          setNotice(
            'Not enough free space here. Try Auto Arrange.'
          );
        }
      }
    }

    handleDragEnd();
  }

  // ===================================================
  // TOUCH / CLICK PLATE REPOSITIONING
  // ===================================================

  function handleTableClick(event) {
    if (
      !selectedPlateId ||
      viewMode !== 'top' ||
      event.target.closest('.table3d-food-plate')
    ) {
      return;
    }

    const target = getDropPosition(
      event.clientX,
      event.clientY
    );

    const safePosition = findSafePosition(
      target,
      selectedPlateId,
      platePositions,
      plateSize
    );

    if (safePosition) {
      setCustomPositions((previous) => ({
        ...previous,
        [selectedPlateId]: safePosition,
      }));

      setNotice('');
    } else {
      setNotice('Choose another empty space.');
    }
  }

  // ===================================================
  // PREPARE TABLE PREVIEW
  // ===================================================

  function handleBookTable() {
    if (!totalPlateCount) return;

    const reference =
      `FD-${Date.now().toString(36).toUpperCase()}`;

    setConfirmation(
      `Table preview ${reference} is ready. Your food selection has not yet been submitted.`
    );
  }

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <section
      id="set-table"
      className="table3d-section"
    >
      <div className="table3d-container">

        {/* SECTION HEADING */}

        <header className="table3d-heading">

          <span className="table3d-eyebrow">
            <Sparkles size={15} />
            THE INTERACTIVE DINING EXPERIENCE
          </span>

          <h2>
            SET YOUR OWN <em>TABLE.</em>
          </h2>

          <p>
            Choose your favourite dishes, arrange
            your table and create your perfect meal.
          </p>

        </header>

        {/* MAIN LAYOUT */}

        <div className="table3d-main-grid">

          {/* ======================================
              LEFT — FOOD MENU
          ====================================== */}

          <aside className="table3d-menu-panel">

            <div className="table3d-panel-heading">

              <span className="table3d-small-label">
                EXPLORE OUR MENU
              </span>

              <h3>Choose your dishes</h3>

              <p>
                Drag a dish or tap the add button.
              </p>

            </div>

            {/* SEARCH */}

            <div className="table3d-search">

              <Search size={17} />

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search dishes..."
                aria-label="Search dishes"
              />

              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch('')}
                >
                  <X size={15} />
                </button>
              )}

            </div>

            {/* CATEGORY NAVIGATION */}

            <div className="table3d-categories">

              <button
                type="button"
                className={`table3d-category ${
                  activeCategory === 'all'
                    ? 'is-active'
                    : ''
                }`}
                onClick={() => setActiveCategory('all')}
              >
                <span className="table3d-all-category">
                  <Utensils size={20} />
                </span>

                <small>All</small>
              </button>

              {TABLE_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={
                    activeCategory === category.id
                  }
                  onClick={() =>
                    setActiveCategory(category.id)
                  }
                  className={`table3d-category ${
                    activeCategory === category.id
                      ? 'is-active'
                      : ''
                  }`}
                >
                  <SafeImage
                    src={category.thumb}
                    alt={category.label}
                    className="table3d-category-image"
                  />

                  <small>{category.label}</small>

                </button>
              ))}

            </div>

            {/* FOOD ITEMS */}

            <div className="table3d-menu-list table3d-scroll">

              {filteredItems.length === 0 && (
                <div className="table3d-no-results">
                  <Search size={27} />
                  <p>No matching dishes found.</p>
                </div>
              )}

              {filteredItems.map((item) => {

                const quantity =
                  Number(tableCart[item.id]) || 0;

                return (
                  <article
                    key={item.id}
                    draggable
                    onDragStart={(event) =>
                      handleDishDragStart(
                        event,
                        item.id
                      )
                    }
                    onDragEnd={handleDragEnd}
                    className={`table3d-dish-card ${
                      draggingDishId === item.id
                        ? 'is-dragging'
                        : ''
                    }`}
                  >

                    <GripVertical
                      size={15}
                      className="table3d-grip"
                    />

                    <div className="table3d-dish-photo">

                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="table3d-menu-image"
                      />

                      {quantity > 0 && (
                        <span className="table3d-menu-qty">
                          {quantity}
                        </span>
                      )}

                    </div>

                    <div className="table3d-dish-details">

                      <h4>{item.name}</h4>

                      <p>{item.desc}</p>

                      <strong>
                        {formatUSD(item.price)}
                      </strong>

                    </div>

                    <button
                      type="button"
                      className="table3d-add-button"
                      aria-label={`Add ${item.name}`}
                      onClick={() =>
                        handleAddDish(item.id)
                      }
                    >
                      <Plus size={19} />
                    </button>

                  </article>
                );
              })}

            </div>

          </aside>

          {/* ======================================
              CENTER — REALISTIC 3D TABLE
          ====================================== */}

          <main className="table3d-studio-panel">

            <div className="table3d-studio-header">

              <div>

                <span className="table3d-small-label">
                  LIVE TABLE STUDIO
                </span>

                <h3>Your dining experience</h3>

              </div>

              <span className="table3d-live-status">
                <i />
                INTERACTIVE
              </span>

            </div>

            {/* CAMERA VIEW SWITCH */}

            <div className="table3d-view-switch">

              <button
                type="button"
                aria-pressed={viewMode === '3d'}
                onClick={() => changeView('3d')}
                className={
                  viewMode === '3d' ? 'is-active' : ''
                }
              >
                <Box size={16} />
                3D View
              </button>

              <button
                type="button"
                aria-pressed={viewMode === 'top'}
                onClick={() => changeView('top')}
                className={
                  viewMode === 'top' ? 'is-active' : ''
                }
              >
                <LayoutGrid size={16} />
                Top View
              </button>

            </div>

            {/* 3D SCENE */}

            <div
              ref={viewportRef}
              className={`table3d-viewport ${
                isDragOver ? 'is-drop-active' : ''
              }`}
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
            >

              <div
                className="table3d-floor"
                aria-hidden="true"
              />

              <div
                className="table3d-ambient-shadow"
                aria-hidden="true"
              />

              {/* CAMERA CONTROLS */}

              <div className="table3d-camera-controls">

                <button
                  type="button"
                  title="Zoom in"
                  aria-label="Zoom in"
                  disabled={zoom >= 1.3}
                  onClick={() => handleZoom(0.1)}
                >
                  <ZoomIn size={17} />
                </button>

                <button
                  type="button"
                  title="Zoom out"
                  aria-label="Zoom out"
                  disabled={zoom <= 0.75}
                  onClick={() => handleZoom(-0.1)}
                >
                  <ZoomOut size={17} />
                </button>

                <button
                  type="button"
                  title="Reset camera"
                  aria-label="Reset camera"
                  onClick={resetCamera}
                >
                  <Maximize size={16} />
                </button>

              </div>

              <div
                className="table3d-zoom-wrapper"
                style={{
                  '--scene-zoom': zoom,
                }}
              >

                <div
                  ref={sceneRef}
                  className={`table3d-scene ${
                    viewMode === 'top'
                      ? 'is-top-view'
                      : ''
                  }`}
                >

                  {/* RESTAURANT CHAIRS */}

                  {[45, 135, 225, 315].map(
                    (angle) => (
                      <DiningChair
                        key={angle}
                        angle={angle}
                      />
                    )
                  )}

                  {/* TABLE BASE */}

                  <div
                    className="table3d-table-foot"
                    aria-hidden="true"
                  />

                  <div
                    className="table3d-table-column"
                    aria-hidden="true"
                  />

                  {/* HARDWOOD TABLE THICKNESS */}

                  <div
                    className="table3d-table-depth"
                    aria-hidden="true"
                  />

                  {/* MAIN TABLE SURFACE */}

                  <div
                    ref={tableRef}
                    className={`table3d-wood-surface ${
                      isDragOver ? 'is-drag-over' : ''
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={handleTableClick}
                  >

                    <div
                      className="table3d-wood-grain"
                      aria-hidden="true"
                    />

                    <div
                      className="table3d-table-bevel"
                      aria-hidden="true"
                    />

                    <div
                      className="table3d-lazy-susan"
                      aria-hidden="true"
                    />

                    {/* EMPTY TABLE */}

                    {plates.length === 0 && (
                      <div className="table3d-empty-table">

                        <span className="table3d-empty-icon">
                          <Utensils size={30} />
                        </span>

                        <strong>YOUR TABLE</strong>

                        <small>
                          Add something delicious
                        </small>

                        <span className="table3d-empty-hint">
                          DROP FOOD HERE
                        </span>

                      </div>
                    )}

                    {/* INDIVIDUAL FOOD PLATES */}

                    {plates.map((plate) => (
                      <FoodPlate
                        key={plate.plateId}
                        plate={plate}
                        size={plateSize}
                        position={
                          platePositions[plate.plateId]
                        }
                        selected={
                          selectedPlateId === plate.plateId
                        }
                        onSelect={(id) =>
                          setSelectedPlateId(
                            (previous) =>
                              previous === id ? null : id
                          )
                        }
                        onRemove={handleRemoveDish}
                        onDragStart={handlePlateDragStart}
                        onDragEnd={handleDragEnd}
                      />
                    ))}

                    {/* DRAG TARGET */}

                    {isDragOver && (
                      <div className="table3d-drop-outline">

                        <span>
                          <Plus size={16} />
                          DROP HERE
                        </span>

                      </div>
                    )}

                  </div>

                </div>

              </div>

              {/* ZOOM INDICATOR */}

              <span className="table3d-zoom-indicator">
                {Math.round(zoom * 100)}%
              </span>

            </div>

            {/* TABLE INFORMATION */}

            <div className="table3d-studio-footer">

              <div className="table3d-plate-counter">

                <span className="table3d-counter-icon">
                  <Utensils size={19} />
                </span>

                <div>
                  <strong>
                    {totalPlateCount}{' '}
                    {totalPlateCount === 1
                      ? 'Plate'
                      : 'Plates'}
                  </strong>

                  <small>
                    {selectedTableItems.length}
                    {' '}different dishes
                  </small>
                </div>

              </div>

              <button
                type="button"
                className="table3d-arrange-button"
                onClick={handleAutoArrange}
                disabled={!plates.length}
              >
                <RotateCcw size={15} />
                Auto Arrange
              </button>

            </div>

            <div className="table3d-instructions">

              <Move size={14} />

              <span>
                {viewMode === 'top'
                  ? 'Select a plate and tap an empty space to move it.'
                  : 'Move your mouse to explore the 3D table.'}
              </span>

            </div>

            {totalPlateCount > MAX_VISIBLE_PLATES && (
              <p className="table3d-capacity-notice">
                Showing {MAX_VISIBLE_PLATES} of{' '}
                {totalPlateCount} plates. All quantities
                are included in your bill.
              </p>
            )}

            {notice && (
              <p
                className="table3d-capacity-notice"
                role="status"
              >
                {notice}
              </p>
            )}

          </main>

          {/* ======================================
              RIGHT — ORDER SUMMARY
          ====================================== */}

          <aside className="table3d-receipt">

            <div className="table3d-receipt-header">

              <span className="table3d-receipt-icon">
                <ShoppingBag size={23} />
              </span>

              <div>

                <small>YOUR SELECTION</small>

                <h3>Table Summary</h3>

              </div>

              <span className="table3d-receipt-count">
                {totalPlateCount}
              </span>

            </div>

            <div className="table3d-receipt-body">

              <div className="table3d-receipt-items table3d-scroll">

                {selectedTableItems.length === 0 ? (

                  <div className="table3d-empty-cart">

                    <Utensils size={35} />

                    <strong>Your table is empty</strong>

                    <p>
                      Add your favourite dishes to
                      get started.
                    </p>

                  </div>

                ) : (

                  selectedTableItems.map((item) => (

                    <div
                      key={item.id}
                      className="table3d-receipt-item"
                    >

                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="table3d-receipt-image"
                      />

                      <div className="table3d-receipt-details">

                        <h4>{item.name}</h4>

                        <strong>
                          {formatUSD(
                            item.price * item.qty
                          )}
                        </strong>

                        <div className="table3d-quantity">

                          <button
                            type="button"
                            aria-label={`Decrease ${item.name}`}
                            onClick={() =>
                              handleUpdateQty(
                                item.id,
                                -1
                              )
                            }
                          >
                            {item.qty === 1
                              ? <Trash2 size={13} />
                              : <Minus size={14} />
                            }
                          </button>

                          <span>{item.qty}</span>

                          <button
                            type="button"
                            aria-label={`Increase ${item.name}`}
                            onClick={() =>
                              handleUpdateQty(
                                item.id,
                                1
                              )
                            }
                          >
                            <Plus size={14} />
                          </button>

                        </div>

                      </div>

                    </div>

                  ))

                )}

              </div>

              {/* BILL */}

              <div className="table3d-bill">

                <div className="table3d-bill-row">

                  <span>Subtotal</span>

                  <strong>
                    {formatUSD(subtotal)}
                  </strong>

                </div>

                <div className="table3d-bill-row">

                  <span>
                    Tax ({TAX_RATE * 100}%)
                  </span>

                  <strong>
                    {formatUSD(tax)}
                  </strong>

                </div>

                <div className="table3d-bill-total">

                  <span>Total</span>

                  <strong>
                    {formatUSD(total)}
                  </strong>

                </div>

              </div>

              <button
                type="button"
                className="table3d-book-button"
                disabled={!totalPlateCount}
                onClick={handleBookTable}
              >

                <span>PREVIEW THIS TABLE</span>

                <ArrowRight size={19} />

              </button>

              {confirmation && (

                <div
                  className="table3d-confirmation"
                  role="status"
                >

                  <CheckCircle2 size={21} />

                  <span>{confirmation}</span>

                </div>

              )}

              <p className="table3d-receipt-note">
                Create your perfect dining experience.
              </p>

            </div>

          </aside>

        </div>

      </div>
    </section>
  );
}
