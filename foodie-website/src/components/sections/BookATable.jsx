
'use client';

import React, {
  useState,
  useMemo,
  useRef,
} from 'react';

import {
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  ArrowRight,
  Minus,
  Plus,
  UserRound,
  Phone,
  Grip,
  MapPin,
  Sparkles,
  Heart,
  Gift,
  Copy,
  RotateCcw,
  Utensils,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Armchair,
  MessageSquare,
} from 'lucide-react';

import {
  RESERVATION_TIMES,
} from '@/data/cocktailsAndSpecials';

import SafeImage from '@/components/ui/SafeImage';

import './BookATable.css';

// =====================================================
// RESTAURANT TABLE CONFIGURATION
// =====================================================

const RESTAURANT_TABLES = [
  {
    id: 'T01',
    capacity: 2,
    type: 'Window Side',
    shape: 'round',
    available: true,
  },
  {
    id: 'T02',
    capacity: 4,
    type: 'Window Side',
    shape: 'square',
    available: true,
  },
  {
    id: 'T03',
    capacity: 4,
    type: 'Main Dining',
    shape: 'square',
    available: true,
  },
  {
    id: 'T04',
    capacity: 4,
    type: 'Main Dining',
    shape: 'square',
    available: false,
  },
  {
    id: 'T05',
    capacity: 6,
    type: 'Family Dining',
    shape: 'rectangle',
    available: true,
  },
  {
    id: 'T06',
    capacity: 8,
    type: 'Private Dining',
    shape: 'rectangle',
    available: true,
  },
];

// =====================================================
// SPECIAL OCCASIONS
// =====================================================

const OCCASIONS = [
  { label: 'Casual Dining', icon: Utensils },
  { label: 'Birthday', icon: Gift },
  { label: 'Anniversary', icon: Heart },
  { label: 'Celebration', icon: Sparkles },
];

// =====================================================
// GENERATE NEXT 7 DAYS
// =====================================================

function generateDates() {
  const today = new Date();

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);

    date.setDate(today.getDate() + index);

    const year = date.getFullYear();

    const month = String(
      date.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
      date.getDate()
    ).padStart(2, '0');

    return {
      id: `${year}-${month}-${day}`,

      day: date.getDate(),

      weekday: date.toLocaleDateString(
        'en-IN',
        { weekday: 'short' }
      ),

      month: date.toLocaleDateString(
        'en-IN',
        { month: 'short' }
      ),

      fullDate: date.toLocaleDateString(
        'en-IN',
        {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }
      ),

      label:
        index === 0
          ? 'Today'
          : index === 1
          ? 'Tomorrow'
          : date.toLocaleDateString(
              'en-IN',
              { weekday: 'long' }
            ),
    };
  });
}

// =====================================================
// CHECK PAST TIME SLOTS
// =====================================================

function isPastTime(dateId, time) {
  const match = String(time)
    .trim()
    .match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);

  if (!match) return false;

  let hours = Number(match[1]);
  const minutes = Number(match[2]);

  const period = match[3].toUpperCase();

  if (period === 'PM' && hours !== 12) {
    hours += 12;
  }

  if (period === 'AM' && hours === 12) {
    hours = 0;
  }

  const [year, month, day] =
    dateId.split('-').map(Number);

  const reservationDate = new Date(
    year,
    month - 1,
    day,
    hours,
    minutes
  );

  return reservationDate <= new Date();
}

// =====================================================
// TABLE COMPONENT
// =====================================================

function DiningTable({
  table,
  selected,
  guests,
  dragging,
  onSelect,
}) {
  const [dragOver, setDragOver] =
    useState(false);

  const insufficientCapacity =
    table.capacity < guests;

  const disabled =
    !table.available || insufficientCapacity;

  const handleDrop = (event) => {
    event.preventDefault();

    setDragOver(false);

    if (
      event.dataTransfer.getData('text/plain') ===
        'foodie-reservation' &&
      !disabled
    ) {
      onSelect(table);
    }
  };

  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      aria-label={`${table.id}, ${table.capacity} seats, ${
        table.type
      }${
        !table.available
          ? ', unavailable'
          : insufficientCapacity
          ? ', insufficient capacity'
          : ''
      }`}
      onClick={() => onSelect(table)}
      onDragOver={(event) => {
        if (disabled) return;

        event.preventDefault();

        event.dataTransfer.dropEffect = 'copy';

        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      className={[
        'foodie-dining-table',
        `foodie-table-${table.shape}`,
        selected ? 'foodie-table-selected' : '',
        disabled ? 'foodie-table-disabled' : '',
        dragging && !disabled
          ? 'foodie-table-droppable'
          : '',
        dragOver ? 'foodie-table-drag-over' : '',
      ].join(' ')}
    >
      {/* TOP CHAIRS */}

      <span className="foodie-table-chairs foodie-chairs-top">
        {Array.from({
          length: Math.ceil(table.capacity / 2),
        }).map((_, index) => (
          <i key={index} />
        ))}
      </span>

      {/* TABLE SURFACE */}

      <span className="foodie-table-surface">

        <span className="foodie-table-number">
          {table.id}
        </span>

        <span className="foodie-table-capacity">
          <Users size={11} />
          {table.capacity} Seats
        </span>

        {selected && (
          <CheckCircle2
            className="foodie-table-check"
            size={17}
          />
        )}

      </span>

      {/* BOTTOM CHAIRS */}

      <span className="foodie-table-chairs foodie-chairs-bottom">
        {Array.from({
          length: Math.floor(table.capacity / 2),
        }).map((_, index) => (
          <i key={index} />
        ))}
      </span>

      <span className="foodie-table-type">
        {!table.available
          ? 'Unavailable'
          : insufficientCapacity
          ? 'Too Small'
          : table.type}
      </span>

    </button>
  );
}

// =====================================================
// MAIN RESERVATION COMPONENT
// =====================================================

export default function BookATable() {

  const dates = useMemo(generateDates, []);

  const [resDate, setResDate] =
    useState(dates[0].id);

  const [resGuests, setResGuests] =
    useState(2);

  const [resTime, setResTime] =
    useState(() =>
      RESERVATION_TIMES.find(
        (time) =>
          !isPastTime(dates[0].id, time)
      ) || ''
    );

  const [resName, setResName] =
    useState('');

  const [resPhone, setResPhone] =
    useState('');

  const [resEmail, setResEmail] =
    useState('');

  const [occasion, setOccasion] =
    useState('Casual Dining');

  const [specialRequest, setSpecialRequest] =
    useState('');

  const [selectedTable, setSelectedTable] =
    useState(null);

  const [dragging, setDragging] =
    useState(false);

  const [confirmation, setConfirmation] =
    useState(null);

  const [error, setError] =
    useState('');

  const [copied, setCopied] =
    useState(false);

  const dateScrollRef = useRef(null);

  const confirmationRef = useRef(null);

  // ===================================================
  // CURRENT RESERVATION DETAILS
  // ===================================================

  const selectedDate =
    dates.find((date) => date.id === resDate);

  const availableTables =
    RESTAURANT_TABLES.filter(
      (table) =>
        table.available &&
        table.capacity >= resGuests
    );

  // ===================================================
  // DATE SELECTION
  // ===================================================

  const handleDateChange = (date) => {

    setResDate(date.id);

    setError('');

    setSelectedTable(null);

    setResTime((previous) => {

      if (
        previous &&
        !isPastTime(date.id, previous)
      ) {
        return previous;
      }

      return (
        RESERVATION_TIMES.find(
          (time) => !isPastTime(date.id, time)
        ) || ''
      );

    });
  };

  // ===================================================
  // DATE CAROUSEL
  // ===================================================

  const scrollDates = (direction) => {

    dateScrollRef.current?.scrollBy({
      left: direction * 220,
      behavior: 'smooth',
    });

  };

  // ===================================================
  // GUEST MANAGEMENT
  // ===================================================

  const handleGuestChange = (value) => {

    const guests = Math.min(
      8,
      Math.max(1, value)
    );

    setResGuests(guests);

    setError('');

    if (
      selectedTable &&
      selectedTable.capacity < guests
    ) {
      setSelectedTable(null);
    }

  };

  // ===================================================
  // TABLE SELECTION
  // ===================================================

  const handleTableSelect = (table) => {

    if (!table.available) {
      setError('This table is unavailable.');
      return;
    }

    if (table.capacity < resGuests) {
      setError(
        'Please select a table with enough seats.'
      );
      return;
    }

    setSelectedTable(table);

    setError('');

    setDragging(false);

  };

  // ===================================================
  // AUTO SELECT BEST TABLE
  // ===================================================

  const handleAutoSelect = () => {

    const bestTable = [...availableTables]
      .sort(
        (a, b) => a.capacity - b.capacity
      )[0];

    if (!bestTable) {
      setError(
        'No suitable table is currently available.'
      );
      return;
    }

    handleTableSelect(bestTable);

  };

  // ===================================================
  // RESERVATION DRAG AND DROP
  // ===================================================

  const handleDragStart = (event) => {

    event.dataTransfer.setData(
      'text/plain',
      'foodie-reservation'
    );

    event.dataTransfer.effectAllowed = 'copy';

    setDragging(true);

  };

  // ===================================================
  // PHONE NUMBER VALIDATION
  // ===================================================

  const handlePhoneChange = (event) => {

    const value = event.target.value
      .replace(/[^\d+\s()-]/g, '')
      .slice(0, 20);

    setResPhone(value);

    setError('');

  };

  // ===================================================
  // SUBMIT RESERVATION PREVIEW
  // ===================================================

  const handleSubmit = (event) => {

    event.preventDefault();

    setError('');

    if (resName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const phone = resPhone.replace(/\D/g, '');

    if (
      phone.length < 10 ||
      phone.length > 15
    ) {
      setError(
        'Please enter a valid phone number.'
      );
      return;
    }

    if (
      !resTime ||
      isPastTime(resDate, resTime)
    ) {
      setError(
        'Please select a future time slot.'
      );
      return;
    }

    if (!selectedTable) {
      setError(
        'Please select a table from the floor plan.'
      );
      return;
    }

    if (
      !selectedTable.available ||
      selectedTable.capacity < resGuests
    ) {
      setError(
        'Please select another suitable table.'
      );
      return;
    }

    const reference =
      `FD-${globalThis.crypto?.randomUUID?.()
        .slice(0, 8)
        .toUpperCase() ||
        Date.now().toString(36).toUpperCase()}`;

    const reservation = {
      reference,
      name: resName.trim(),
      phone: resPhone.trim(),
      email: resEmail.trim(),
      date: selectedDate.fullDate,
      time: resTime,
      guests: resGuests,
      table: selectedTable.id,
      seating: selectedTable.type,
      occasion,
      specialRequest: specialRequest.trim(),
    };

    // DEMO ONLY:
    // Replace this with your backend reservation API.
    // Show actual confirmation only after server success.

    setConfirmation(reservation);

    setCopied(false);

    requestAnimationFrame(() => {
      confirmationRef.current?.focus();
    });

  };

  // ===================================================
  // COPY RESERVATION DETAILS
  // ===================================================

  const handleCopy = async () => {

    if (!confirmation) return;

    const details = [
      'FOODIE RESERVATION PREVIEW',
      `Reference: ${confirmation.reference}`,
      `Guest: ${confirmation.name}`,
      `Date: ${confirmation.date}`,
      `Time: ${confirmation.time}`,
      `Guests: ${confirmation.guests}`,
      `Table: ${confirmation.table}`,
      `Seating: ${confirmation.seating}`,
      `Occasion: ${confirmation.occasion}`,
      'Status: Not submitted to restaurant',
    ].join('\n');

    try {

      await navigator.clipboard.writeText(
        details
      );

      setCopied(true);

    } catch {

      setError(
        'Unable to copy. Please copy the details manually.'
      );

    }

  };

  // ===================================================
  // RESET RESERVATION
  // ===================================================

  const handleReset = () => {

    setConfirmation(null);

    setSelectedTable(null);

    setResDate(dates[0].id);

    setResGuests(2);

    setResTime(
      RESERVATION_TIMES.find(
        (time) =>
          !isPastTime(dates[0].id, time)
      ) || ''
    );

    setResName('');

    setResPhone('');

    setResEmail('');

    setOccasion('Casual Dining');

    setSpecialRequest('');

    setError('');

    setCopied(false);

  };

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <section
      id="reserve"
      className="foodie-reservation-section"
    >

      {/* BACKGROUND DECORATIONS */}

      <div
        className="foodie-reservation-decoration decoration-one"
        aria-hidden="true"
      />

      <div
        className="foodie-reservation-decoration decoration-two"
        aria-hidden="true"
      />

      <div className="foodie-reservation-container">

        {/* SECTION HEADING */}

        <div className="foodie-reservation-heading">

          <span className="foodie-reservation-eyebrow">
            <span />
            YOUR TABLE AWAITS
            <span />
          </span>

          <h2>
            BOOK A <em>TABLE.</em>
          </h2>

          <p>
            Great food. Beautiful moments.
            Your perfect table.
          </p>

        </div>

        {/* MAIN RESERVATION GRID */}

        <div className="foodie-reservation-grid">

          {/* ==========================================
              LEFT SIDE — RESTAURANT & FLOOR PLAN
          ========================================== */}

          <div className="foodie-reservation-left">

            {/* RESTAURANT IMAGE */}

            <div className="foodie-dining-image">

              <SafeImage
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85"
                alt="Elegant restaurant dining interior"
                className="foodie-dining-photo"
              />

              <div className="foodie-dining-overlay" />

              <div className="foodie-dining-image-content">

                <span className="foodie-dining-tag">
                  <Sparkles size={13} />
                  THE FOODIE EXPERIENCE
                </span>

                <h3>
                  More than just
                  <br />
                  a meal.
                </h3>

                <p>
                  Make every moment memorable.
                </p>

              </div>

            </div>

            {/* INTERACTIVE FLOOR PLAN */}

            <div className="foodie-floor-card">

              <div className="foodie-floor-heading">

                <div>

                  <span className="foodie-small-label">
                    INTERACTIVE SEATING
                  </span>

                  <h3>Choose your table</h3>

                </div>

                <button
                  type="button"
                  onClick={handleAutoSelect}
                  disabled={!!confirmation}
                  className="foodie-auto-select"
                >
                  <Sparkles size={14} />
                  Auto Select
                </button>

              </div>

              <p className="foodie-floor-description">
                Drag your reservation onto a table,
                or simply tap your preferred seat.
              </p>

              {/* DRAGGABLE RESERVATION TICKET */}

              {!confirmation && (
                <div
                  draggable
                  onDragStart={handleDragStart}
                  onDragEnd={() => setDragging(false)}
                  className={`foodie-drag-ticket ${
                    dragging
                      ? 'foodie-ticket-dragging'
                      : ''
                  }`}
                >

                  <span className="foodie-ticket-grip">
                    <Grip size={22} />
                  </span>

                  <span className="foodie-ticket-content">

                    <strong>
                      Your Reservation
                    </strong>

                    <small>
                      {resGuests} Guests ·{' '}
                      {resTime || 'Select time'}
                    </small>

                  </span>

                  <span className="foodie-ticket-action">
                    DRAG ME
                  </span>

                </div>
              )}

              {/* RESTAURANT FLOOR */}

              <div className="foodie-floor-plan">

                <div className="foodie-floor-window">

                  <span />
                  WINDOW SIDE
                  <span />

                </div>

                <div className="foodie-floor-tables">

                  {RESTAURANT_TABLES.map((table) => (

                    <DiningTable
                      key={table.id}
                      table={{
                        ...table,
                        available:
                          table.available &&
                          !confirmation,
                      }}
                      selected={
                        selectedTable?.id === table.id
                      }
                      guests={resGuests}
                      dragging={dragging}
                      onSelect={handleTableSelect}
                    />

                  ))}

                </div>

                <div className="foodie-floor-entrance">
                  <ArrowRight size={14} />
                  RESTAURANT ENTRANCE
                </div>

              </div>

              {/* TABLE LEGEND */}

              <div className="foodie-floor-legend">

                <span>
                  <i className="legend-available" />
                  Available
                </span>

                <span>
                  <i className="legend-selected" />
                  Selected
                </span>

                <span>
                  <i className="legend-unavailable" />
                  Unavailable
                </span>

              </div>

              {/* SELECTED TABLE */}

              {selectedTable && (

                <div className="foodie-selected-table-info">

                  <span className="foodie-selected-table-icon">
                    <Armchair size={21} />
                  </span>

                  <div>

                    <strong>
                      Table {selectedTable.id}
                    </strong>

                    <small>
                      {selectedTable.type} ·{' '}
                      {selectedTable.capacity} Seats
                    </small>

                  </div>

                  <CheckCircle2 size={20} />

                </div>

              )}

              <div className="foodie-availability-note">

                <span />

                {availableTables.length} suitable
                tables in demo layout

              </div>

            </div>

          </div>

          {/* ==========================================
              RIGHT SIDE — RESERVATION FORM
          ========================================== */}

          <div className="foodie-reservation-right">

            {!confirmation ? (

              <form
                onSubmit={handleSubmit}
                className="foodie-reservation-form"
              >

                <div className="foodie-form-heading">

                  <span className="foodie-small-label">
                    PLAN YOUR VISIT
                  </span>

                  <h3>Reservation details</h3>

                  <p>
                    Select your preferences below.
                  </p>

                </div>

                {/* SELECT DATE */}

                <div className="foodie-form-group">

                  <div className="foodie-field-heading">

                    <span>
                      <Calendar size={17} />
                      Select Date
                    </span>

                    <div className="foodie-date-controls">

                      <button
                        type="button"
                        aria-label="Previous dates"
                        onClick={() => scrollDates(-1)}
                      >
                        <ChevronLeft size={17} />
                      </button>

                      <button
                        type="button"
                        aria-label="Next dates"
                        onClick={() => scrollDates(1)}
                      >
                        <ChevronRight size={17} />
                      </button>

                    </div>

                  </div>

                  <div
                    ref={dateScrollRef}
                    className="foodie-date-carousel"
                  >

                    {dates.map((date) => (

                      <button
                        key={date.id}
                        type="button"
                        aria-pressed={
                          resDate === date.id
                        }
                        onClick={() =>
                          handleDateChange(date)
                        }
                        className={`foodie-date-card ${
                          resDate === date.id
                            ? 'foodie-date-active'
                            : ''
                        }`}
                      >

                        <small>{date.weekday}</small>

                        <strong>{date.day}</strong>

                        <span>{date.month}</span>

                        <i />

                      </button>

                    ))}

                  </div>

                </div>

                {/* PARTY SIZE */}

                <div className="foodie-form-group">

                  <div className="foodie-field-heading">

                    <span>
                      <Users size={17} />
                      Party Size
                    </span>

                  </div>

                  <div className="foodie-guest-selector">

                    <div className="foodie-guest-description">

                      <span className="foodie-guest-icon">
                        <Users size={23} />
                      </span>

                      <div>

                        <strong>
                          {resGuests}{' '}
                          {resGuests === 1
                            ? 'Guest'
                            : 'Guests'}
                        </strong>

                        <small>
                          Maximum 8 guests
                        </small>

                      </div>

                    </div>

                    <div className="foodie-guest-counter">

                      <button
                        type="button"
                        aria-label="Remove guest"
                        disabled={resGuests <= 1}
                        onClick={() =>
                          handleGuestChange(
                            resGuests - 1
                          )
                        }
                      >
                        <Minus size={18} />
                      </button>

                      <strong>{resGuests}</strong>

                      <button
                        type="button"
                        aria-label="Add guest"
                        disabled={resGuests >= 8}
                        onClick={() =>
                          handleGuestChange(
                            resGuests + 1
                          )
                        }
                      >
                        <Plus size={18} />
                      </button>

                    </div>

                  </div>

                </div>

                {/* TIME SLOT */}

                <div className="foodie-form-group">

                  <div className="foodie-field-heading">

                    <span>
                      <Clock size={17} />
                      Select Time
                    </span>

                  </div>

                  <div className="foodie-time-grid">

                    {RESERVATION_TIMES.map((time) => {

                      const disabled =
                        isPastTime(resDate, time);

                      return (
                        <button
                          key={time}
                          type="button"
                          disabled={disabled}
                          aria-pressed={
                            resTime === time
                          }
                          onClick={() => {

                            setResTime(time);

                            setSelectedTable(null);

                            setError('');

                          }}
                          className={`foodie-time-slot ${
                            resTime === time
                              ? 'foodie-time-active'
                              : ''
                          }`}
                        >

                          <Clock size={12} />

                          {time}

                        </button>
                      );

                    })}

                  </div>

                </div>

                {/* OCCASION */}

                <div className="foodie-form-group">

                  <div className="foodie-field-heading">

                    <span>
                      <Sparkles size={17} />
                      Special Occasion
                    </span>

                    <small>Optional</small>

                  </div>

                  <div className="foodie-occasion-grid">

                    {OCCASIONS.map((item) => {

                      const Icon = item.icon;

                      return (
                        <button
                          key={item.label}
                          type="button"
                          aria-pressed={
                            occasion === item.label
                          }
                          onClick={() =>
                            setOccasion(item.label)
                          }
                          className={`foodie-occasion-card ${
                            occasion === item.label
                              ? 'foodie-occasion-active'
                              : ''
                          }`}
                        >

                          <Icon size={20} />

                          <span>{item.label}</span>

                        </button>
                      );

                    })}

                  </div>

                </div>

                {/* CONTACT DETAILS */}

                <div className="foodie-form-group">

                  <div className="foodie-field-heading">

                    <span>
                      <UserRound size={17} />
                      Contact Details
                    </span>

                  </div>

                  <div className="foodie-contact-grid">

                    <label className="foodie-input-group">

                      <span>Full Name *</span>

                      <div className="foodie-input-wrapper">

                        <UserRound size={16} />

                        <input
                          required
                          type="text"
                          autoComplete="name"
                          maxLength={80}
                          placeholder="Enter your name"
                          value={resName}
                          onChange={(event) =>
                            setResName(event.target.value)
                          }
                        />

                      </div>

                    </label>

                    <label className="foodie-input-group">

                      <span>Phone Number *</span>

                      <div className="foodie-input-wrapper">

                        <Phone size={16} />

                        <input
                          required
                          type="tel"
                          autoComplete="tel"
                          placeholder="+91 00000 00000"
                          value={resPhone}
                          onChange={handlePhoneChange}
                        />

                      </div>

                    </label>

                  </div>

                  <label className="foodie-input-group foodie-email-field">

                    <span>Email Address (Optional)</span>

                    <input
                      type="email"
                      autoComplete="email"
                      maxLength={120}
                      placeholder="you@example.com"
                      value={resEmail}
                      onChange={(event) =>
                        setResEmail(event.target.value)
                      }
                    />

                  </label>

                </div>

                {/* SPECIAL REQUEST */}

                <div className="foodie-form-group">

                  <label
                    htmlFor="foodie-special-request"
                    className="foodie-field-heading"
                  >

                    <span>
                      <MessageSquare size={17} />
                      Special Requests
                    </span>

                    <small>Optional</small>

                  </label>

                  <textarea
                    id="foodie-special-request"
                    className="foodie-special-request"
                    rows={3}
                    maxLength={300}
                    placeholder="Birthday decoration, dietary requirements, preferred seating..."
                    value={specialRequest}
                    onChange={(event) =>
                      setSpecialRequest(
                        event.target.value
                      )
                    }
                  />

                  <div className="foodie-character-count">
                    {specialRequest.length}/300
                  </div>

                </div>

                {/* LIVE BOOKING SUMMARY */}

                <div className="foodie-booking-summary">

                  <div className="foodie-summary-heading">

                    <Utensils size={17} />

                    Your Reservation

                    <span>LIVE PREVIEW</span>

                  </div>

                  <div className="foodie-summary-grid">

                    <div>

                      <Calendar size={17} />

                      <span>

                        <small>Date</small>

                        <strong>
                          {selectedDate?.fullDate}
                        </strong>

                      </span>

                    </div>

                    <div>

                      <Clock size={17} />

                      <span>

                        <small>Time</small>

                        <strong>
                          {resTime || 'Not selected'}
                        </strong>

                      </span>

                    </div>

                    <div>

                      <Users size={17} />

                      <span>

                        <small>Party Size</small>

                        <strong>
                          {resGuests} Guests
                        </strong>

                      </span>

                    </div>

                    <div>

                      <MapPin size={17} />

                      <span>

                        <small>Table</small>

                        <strong>
                          {selectedTable
                            ? selectedTable.id
                            : 'Not selected'}
                        </strong>

                      </span>

                    </div>

                  </div>

                </div>

                {/* ERROR MESSAGE */}

                {error && (

                  <div
                    role="alert"
                    className="foodie-reservation-error"
                  >
                    <AlertCircle size={18} />
                    {error}
                  </div>

                )}

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="foodie-reservation-submit"
                >

                  <span>
                    PREVIEW RESERVATION
                  </span>

                  <span className="foodie-submit-arrow">
                    <ArrowRight size={20} />
                  </span>

                </button>

                <p className="foodie-reservation-note">
                  <CheckCircle2 size={13} />
                  No payment required for this preview.
                </p>

              </form>

            ) : (

              /* ======================================
                 RESERVATION PREVIEW SCREEN
              ====================================== */

              <div
                ref={confirmationRef}
                tabIndex={-1}
                className="foodie-confirmation"
              >

                <div className="foodie-success-animation">

                  <span className="foodie-success-ring ring-one" />

                  <span className="foodie-success-ring ring-two" />

                  <span className="foodie-success-ring ring-three" />

                  <span className="foodie-success-icon">
                    <CheckCircle2 size={53} />
                  </span>

                  {Array.from(
                    { length: 12 },
                    (_, index) => (

                      <i
                        key={index}
                        className="foodie-success-particle"
                        style={{
                          '--angle':
                            `${index * 30}deg`,
                          '--particle-color':
                            [
                              '#84cc16',
                              '#facc15',
                              '#c8102e',
                            ][index % 3],
                          '--particle-delay':
                            `${index * 35}ms`,
                        }}
                      />

                    )
                  )}

                </div>

                <span className="foodie-small-label">
                  RESERVATION PREVIEW READY
                </span>

                <h3>You're all set!</h3>

                <p>
                  Thank you, {confirmation.name}.
                  Your reservation details are ready.
                  This preview has not been submitted
                  to the restaurant.
                </p>

                {/* RESERVATION TICKET */}

                <div className="foodie-confirmation-ticket">

                  <div className="foodie-confirmation-ticket-header">

                    <span>FOODIE</span>

                    <small>
                      RESERVATION PREVIEW
                    </small>

                  </div>

                  <div className="foodie-confirmation-reference">

                    <small>REFERENCE NUMBER</small>

                    <strong>
                      {confirmation.reference}
                    </strong>

                  </div>

                  <div className="foodie-ticket-divider" />

                  <div className="foodie-confirmation-details">

                    <div>
                      <span>Guest Name</span>
                      <strong>{confirmation.name}</strong>
                    </div>

                    <div>
                      <span>Date</span>
                      <strong>{confirmation.date}</strong>
                    </div>

                    <div>
                      <span>Time</span>
                      <strong>{confirmation.time}</strong>
                    </div>

                    <div>
                      <span>Guests</span>
                      <strong>{confirmation.guests}</strong>
                    </div>

                    <div>
                      <span>Table Number</span>
                      <strong>{confirmation.table}</strong>
                    </div>

                    <div>
                      <span>Seating</span>
                      <strong>{confirmation.seating}</strong>
                    </div>

                    <div>
                      <span>Occasion</span>
                      <strong>{confirmation.occasion}</strong>
                    </div>

                  </div>

                  <div className="foodie-confirmation-status">

                    <span />

                    PREVIEW ONLY

                  </div>

                </div>

                {error && (
                  <p
                    role="alert"
                    className="foodie-reservation-error"
                  >
                    {error}
                  </p>
                )}

                <div className="foodie-confirmation-actions">

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="foodie-copy-button"
                  >

                    {copied
                      ? <CheckCircle2 size={17} />
                      : <Copy size={17} />
                    }

                    {copied
                      ? 'Copied!'
                      : 'Copy Details'}

                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="foodie-reset-button"
                  >

                    <RotateCcw size={17} />

                    New Reservation

                  </button>

                </div>

              </div>

            )}

          </div>

        </div>

      </div>

    </section>
  );
}
