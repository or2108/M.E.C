'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CalendarDays, ChevronLeft, ChevronRight, Clock, Phone, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons';

const SERVICE_NAMES: Record<string, string> = {
  face: 'טיפול פנים קלאסי',
  pedicure: 'פדיקור רפואי משולב',
  antiaging: 'אנטי אייג׳ינג פרימיום',
  acne: 'אקנה ופיגמנטציה',
  nail: 'שיקום ציפורן חודרנית',
  eyes: 'עיניים וצוואר ממוקד',
};

const CLINIC_PHONE = '0544410760';
const WHATSAPP_NUMBER = '972544410760';

const TIME_SLOTS = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00'] as const;

const WEEKDAYS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'] as const;

const MONTH_FMT = new Intl.DateTimeFormat('he-IL', { month: 'long', year: 'numeric' });
const FULL_DATE_FMT = new Intl.DateTimeFormat('he-IL', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addMonths(date: Date, delta: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + delta, 1);
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/** Friday (5) and Saturday (6) are closed; past days are not bookable. */
function isWeekendClosed(day: Date): boolean {
  const dow = day.getDay();
  return dow === 5 || dow === 6;
}

function isDayDisabled(day: Date, today: Date, now: Date): boolean {
  if (isWeekendClosed(day)) return true;
  const t = day.getTime();
  const todayT = today.getTime();
  if (t < todayT) return true;
  // Today stays selectable while at least the last slot is still reachable.
  if (t === todayT && now.getHours() >= 17) return true;
  return false;
}

function isSlotDisabled(slot: string, day: Date | null, today: Date, now: Date): boolean {
  if (!day) return true;
  if (!isSameDay(day, today)) return false;
  const [hours, minutes] = slot.split(':').map(Number);
  const slotMinutes = hours * 60 + minutes;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  return slotMinutes <= nowMinutes + 30;
}

function buildMonthGrid(monthDate: Date): Array<Date | null> {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay(); // 0 = Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<Date | null> = [];

  for (let i = 0; i < firstWeekday; i += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) cells.push(new Date(year, month, day));
  while (cells.length < 42) cells.push(null); // keep a stable 6-row grid

  return cells;
}

export function BookingCalendar() {
  const searchParams = useSearchParams();
  const serviceName = SERVICE_NAMES[searchParams.get('service') ?? ''];

  const [today, setToday] = useState<Date | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  const [viewMonth, setViewMonth] = useState<Date | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  useEffect(() => {
    const current = new Date();
    setToday(startOfDay(current));
    setNow(current);
    setViewMonth(startOfMonth(current));
  }, []);

  if (!today || !now || !viewMonth) {
    return <div className="booking-calendar booking-calendar--loading" aria-hidden="true" />;
  }

  const cells = buildMonthGrid(viewMonth);
  const currentMonth = startOfMonth(today);
  const lastAllowedMonth = addMonths(currentMonth, 6);
  const canGoPrev = viewMonth.getTime() > currentMonth.getTime();
  const canGoNext = viewMonth.getTime() < lastAllowedMonth.getTime();

  const formattedDate = selectedDate ? FULL_DATE_FMT.format(selectedDate) : null;
  const dayIsValid =
    selectedDate !== null && !isDayDisabled(selectedDate, today, now);
  const slotIsValid =
    selectedTime !== null &&
    !isSlotDisabled(selectedTime, selectedDate, today, now);
  const ready = Boolean(dayIsValid && slotIsValid && formattedDate && selectedTime);

  const messageParts = ['היי שירלי, אשמח לבדוק זמינות לתור'];
  if (serviceName) messageParts.push(`עבור ${serviceName}`);
  if (formattedDate && selectedTime) {
    messageParts.push(`— ${formattedDate}, בשעה ${selectedTime}`);
  }
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `${messageParts.join(' ')}.`,
  )}`;

  const selectDay = (day: Date) => {
    if (isDayDisabled(day, today, now)) return;
    setSelectedDate(day);
    setSelectedTime(null);
  };

  return (
    <div className="booking-calendar">
      <div className="booking-cal">
        <div className="booking-cal__head">
          <span className="booking-cal__month-label" aria-live="polite">
            {MONTH_FMT.format(viewMonth)}
          </span>
          <div className="booking-cal__nav">
            <button
              type="button"
              className="booking-cal__navbtn"
              onClick={() => setViewMonth(addMonths(viewMonth, -1))}
              disabled={!canGoPrev}
              aria-label="חודש קודם"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="booking-cal__navbtn"
              onClick={() => setViewMonth(addMonths(viewMonth, 1))}
              disabled={!canGoNext}
              aria-label="חודש הבא"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="booking-cal__weekdays" aria-hidden="true">
          {WEEKDAYS.map((label, index) => (
            <span key={label} className={index >= 5 ? 'is-weekend' : undefined}>
              {label}
            </span>
          ))}
        </div>

        <div className="booking-cal__grid" role="group" aria-label={`לוח חודש ${MONTH_FMT.format(viewMonth)}`}>
          {cells.map((day, index) => {
            if (!day) {
              return (
                <span
                  key={`empty-${index}`}
                  className="booking-cal__cell booking-cal__cell--empty"
                  aria-hidden="true"
                />
              );
            }

            const disabled = isDayDisabled(day, today, now);
            const selected = selectedDate !== null && isSameDay(day, selectedDate);
            const isToday = isSameDay(day, today);
            const weekend = isWeekendClosed(day);
            const label = FULL_DATE_FMT.format(day);
            const classes = [
              'booking-cal__cell',
              weekend ? 'is-weekend' : '',
              isToday ? 'is-today' : '',
              selected ? 'is-selected' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <button
                key={`${day.getFullYear()}-${day.getMonth()}-${day.getDate()}`}
                type="button"
                className={classes}
                disabled={disabled}
                onClick={() => selectDay(day)}
                aria-label={disabled ? `${label} — סגור` : label}
                aria-pressed={selected}
              >
                <span>{day.getDate()}</span>
                {isToday && <span className="booking-cal__today-dot" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <div className="booking-cal__legend">
          <span>
            <i className="is-open" aria-hidden="true" />
            זמין לבחירה
          </span>
          <span>
            <i className="is-closed" aria-hidden="true" />
            סגור · ו׳–ש׳
          </span>
        </div>
      </div>

      <aside className="booking-panel" aria-label="סיכום בקשת התור">
        <p className="booking-panel__eyebrow">הבקשה שלכם</p>
        <h3 className="booking-panel__title">
          {ready ? 'המועד מוכן לשליחה' : 'בוחרים מועד נוח'}
        </h3>

        <div className="booking-panel__summary" aria-live="polite">
          <div className={`booking-summary-row ${formattedDate ? 'is-set' : ''}`}>
            <span className="booking-summary-row__icon" aria-hidden="true">
              <CalendarDays size={17} />
            </span>
            <span className="booking-summary-row__text">
              <span className="booking-summary-row__label">תאריך</span>
              <span className="booking-summary-row__value">
                {formattedDate ?? 'טרם נבחר יום'}
              </span>
            </span>
          </div>

          <div className={`booking-summary-row ${selectedTime ? 'is-set' : ''}`}>
            <span className="booking-summary-row__icon" aria-hidden="true">
              <Clock size={17} />
            </span>
            <span className="booking-summary-row__text">
              <span className="booking-summary-row__label">שעה</span>
              <span className="booking-summary-row__value">
                {selectedTime ? <bdi dir="ltr">{selectedTime}</bdi> : 'טרם נבחרה שעה'}
              </span>
            </span>
          </div>

          {serviceName && (
            <div className="booking-summary-row is-set">
              <span className="booking-summary-row__icon" aria-hidden="true">
                <Sparkles size={17} />
              </span>
              <span className="booking-summary-row__text">
                <span className="booking-summary-row__label">טיפול</span>
                <span className="booking-summary-row__value">{serviceName}</span>
              </span>
            </div>
          )}
        </div>

        <div className="booking-panel__slots-head">
          <span className="booking-panel__slots-title">שעה מוצעת</span>
          <span className="booking-panel__slots-hint">
            {selectedDate ? 'א׳–ה׳ · 09:00–19:00' : 'בחרו יום בלוח'}
          </span>
        </div>

        <div className="booking-slots" role="group" aria-label="בחירת שעה">
          {TIME_SLOTS.map((slot) => {
            const disabled = isSlotDisabled(slot, selectedDate, today, now);
            const selected = selectedTime === slot;
            return (
              <button
                key={slot}
                type="button"
                className={`booking-slot ${selected ? 'is-selected' : ''}`}
                disabled={disabled}
                onClick={() => setSelectedTime(slot)}
                aria-pressed={selected}
                aria-label={`שעה ${slot}`}
              >
                <bdi dir="ltr">{slot}</bdi>
              </button>
            );
          })}
        </div>

        <a
          className="btn btn--wa btn--lg booking-submit"
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!ready}
          tabIndex={ready ? undefined : -1}
          onClick={(event) => {
            if (!ready) event.preventDefault();
          }}
        >
          <WhatsAppIcon size={18} />
          <span>שליחת בקשה לשירלי</span>
        </a>

        <p className="booking-panel__note" aria-live="polite">
          {ready
            ? 'הבקשה תיפתח בוואטסאפ עם התאריך והשעה. התור מאושר רק לאחר ששירלי תאשר פנויות.'
            : 'בוחרים יום ושעה, ואז שולחים לשירלי לבדיקת פנויות. התור מאושר רק לאחר אישור.'}
        </p>

        <a className="booking-panel__phone" href={`tel:${CLINIC_PHONE}`}>
          <Phone size={15} aria-hidden="true" />
          <span>
            מעדיפים טלפון? <bdi dir="ltr">054-441-0760</bdi>
          </span>
        </a>
      </aside>
    </div>
  );
}
