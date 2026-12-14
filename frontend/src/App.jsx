import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useNavigate,
  useParams,
  Navigate
} from "react-router-dom";
import "./App.css";

const API = "http://localhost:5000/api";

function EventCard({ event, booked, onBook }) {
  return (
    <div className="event-card">
      <div className="event-cover">
        <span>{event.category}</span>
        <div className="cover-icon">✦</div>
      </div>
      <div className="event-content">
        <span className="category-label">{event.category}</span>
        <h3>{event.title}</h3>
        <p>📅 {event.date}</p>
        <p>📍 {event.location}</p>
        <div className="card-actions">
          <Link className="outline-btn" to={`/events/${event._id}`}>
            View Details
          </Link>
          <button disabled={booked} onClick={() => onBook(event)}>
            {booked ? "Booked ✓" : "Book Now"}
          </button>
        </div>
      </div>
    </div>
  );
}

function EventEase() {
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [eventResponse, bookingResponse] = await Promise.all([
        fetch(`${API}/events`),
        fetch(`${API}/bookings`)
      ]);

      if (!eventResponse.ok || !bookingResponse.ok) {
        throw new Error("Unable to load data");
      }

      const eventData = await eventResponse.json();
      const bookingData = await bookingResponse.json();

      setEvents(eventData);
      setBookings(bookingData.filter((booking) => booking.event));
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleBooking(event) {
    const alreadyBooked = bookings.some(
      (booking) => booking.event?._id === event._id
    );

    if (alreadyBooked) {
      setMessage("You have already booked this event.");
      return;
    }

    try {
      const response = await fetch(`${API}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventId: event._id })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setBookings((previous) => [...previous, data]);
      setMessage(`${event.title} booked successfully!`);
    } catch (error) {
      setMessage(error.message);
    }
  }

  const bookedEventIds = bookings.map((booking) => booking.event?._id);

  return (
    <div className="site">
      <nav className="navbar">
        <Link to="/" className="brand">
          <span className="brand-icon">E</span>
          EventEase
        </Link>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/events">Explore Events</NavLink>
          <NavLink to="/bookings">My Bookings</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </div>

        <Link to="/events" className="nav-button">Explore Now ↗</Link>
      </nav>

      {message && (
        <div className="notice">
          {message}
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      {loading ? (
        <div className="loading">Loading EventEase...</div>
      ) : (
        <Routes>
          <Route
            path="/"
            element={<Home events={events} bookedIds={bookedEventIds} onBook={handleBooking} />}
          />
          <Route
            path="/events"
            element={<Explore events={events} bookedIds={bookedEventIds} onBook={handleBooking} />}
          />
          <Route
            path="/events/:id"
            element={<EventDetails events={events} bookedIds={bookedEventIds} onBook={handleBooking} />}
          />
          <Route
            path="/bookings"
            element={<Bookings bookings={bookings} />}
          />
          <Route
            path="/dashboard"
            element={<Dashboard events={events} bookings={bookings} />}
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      )}

      <footer>
        <h3>EventEase</h3>
        <p>Discover events. Create memories. Enjoy experiences.</p>
        <p>© 2026 EventEase. All rights reserved.</p>
      </footer>
    </div>
  );
}

function Home({ events, bookedIds, onBook }) {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">YOUR NEXT EXPERIENCE STARTS HERE</span>
          <h1>Discover events.<br /><span>Make memories.</span></h1>
          <p>
            Find exciting events, connect with people and book
            experiences that inspire you.
          </p>
          <div className="hero-actions">
            <Link to="/events" className="primary-btn">Explore Events →</Link>
            <Link to="/dashboard" className="hero-link">View Dashboard ↗</Link>
          </div>
          <div className="hero-stats">
            <div><strong>{events.length}+</strong><span>Events</span></div>
            <div><strong>Easy</strong><span>Booking</span></div>
            <div><strong>Anytime</strong><span>Discovery</span></div>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-circle">✦</div>
          <div className="floating-card">
            <span>✦ FEATURED EXPERIENCE</span>
            <h3>Your next great<br />event awaits.</h3>
            <p>Discover something amazing.</p>
          </div>
          <div className="art-small">EVENT<br />YOUR WAY</div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HANDPICKED FOR YOU</span>
            <h2>Upcoming Events</h2>
            <p>Explore experiences worth looking forward to.</p>
          </div>
          <Link to="/events" className="text-link">View all events →</Link>
        </div>

        {events.length === 0 ? (
          <p className="empty-state">No events available right now.</p>
        ) : (
          <div className="events-grid">
            {events.slice(0, 3).map((event) => (
              <EventCard
                key={event._id}
                event={event}
                booked={bookedIds.includes(event._id)}
                onBook={onBook}
              />
            ))}
          </div>
        )}
      </section>

      <section className="cta-section">
        <div>
          <span className="eyebrow">DON'T MISS OUT</span>
          <h2>Make your next moment memorable.</h2>
          <p>Find your next favourite experience with EventEase.</p>
        </div>
        <Link to="/events" className="primary-btn">Find an Event →</Link>
      </section>
    </>
  );
}

function Explore({ events, bookedIds, onBook }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(events.map((event) => event.category))];

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="page-container">
      <div className="page-heading">
        <span className="eyebrow">DISCOVER SOMETHING NEW</span>
        <h1>Explore Events</h1>
        <p>Find the right event for your next great experience.</p>
      </div>

      <div className="filter-panel">
        <input
          type="text"
          placeholder="Search by event name or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      <p className="result-count">{filteredEvents.length} events found</p>

      {filteredEvents.length === 0 ? (
        <p className="empty-state">No matching events found.</p>
      ) : (
        <div className="events-grid">
          {filteredEvents.map((event) => (
            <EventCard
              key={event._id}
              event={event}
              booked={bookedIds.includes(event._id)}
              onBook={onBook}
            />
          ))}
        </div>
      )}
    </main>
  );
}

function EventDetails({ events, bookedIds, onBook }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find((item) => item._id === id);

  if (!event) {
    return <main className="page-container empty-state">Event not found.</main>;
  }

  const booked = bookedIds.includes(event._id);

  return (
    <main className="page-container">
      <button className="back-button" onClick={() => navigate("/events")}>
        ← Back to Events
      </button>

      <div className="detail-layout">
        <div className="detail-cover">
          <span>{event.category}</span>
          <div>✦</div>
          <h2>{event.title}</h2>
        </div>

        <div className="detail-info">
          <span className="eyebrow">EVENT INFORMATION</span>
          <h1>{event.title}</h1>
          <p className="detail-description">
            {event.description || "Join us for an exciting experience. Discover, connect and enjoy this event with EventEase."}
          </p>
          <div className="info-item"><span>📅 Date</span><strong>{event.date}</strong></div>
          <div className="info-item"><span>📍 Location</span><strong>{event.location}</strong></div>
          <div className="info-item"><span>✦ Category</span><strong>{event.category}</strong></div>
          <button className="detail-book" disabled={booked} onClick={() => onBook(event)}>
            {booked ? "Already Booked ✓" : "Confirm Booking →"}
          </button>
        </div>
      </div>
    </main>
  );
}

function Bookings({ bookings }) {
  return (
    <main className="page-container">
      <div className="page-heading">
        <span className="eyebrow">YOUR EXPERIENCES</span>
        <h1>My Bookings</h1>
        <p>All your confirmed event bookings in one place.</p>
      </div>

      <div className="booking-summary">
        <div><strong>{bookings.length}</strong><span>Total Bookings</span></div>
        <div><strong>{bookings.length}</strong><span>Confirmed</span></div>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-state">
          <h2>No bookings yet</h2>
          <p>Explore events and book your first experience.</p>
          <Link to="/events" className="primary-btn">Explore Events →</Link>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <div className="booking-row" key={booking._id}>
              <div className="booking-icon">✦</div>
              <div className="booking-info">
                <h3>{booking.event?.title}</h3>
                <p>📅 {booking.event?.date} · 📍 {booking.event?.location}</p>
                <span className="confirmed">● Confirmed</span>
              </div>
              <span className="booking-category">{booking.event?.category}</span>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

function Dashboard({ events, bookings }) {
  const categories = new Set(events.map((event) => event.category)).size;

  return (
    <main className="page-container">
      <div className="page-heading">
        <span className="eyebrow">OVERVIEW</span>
        <h1>Dashboard</h1>
        <p>Track events and your booking activity.</p>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card purple">
          <span>Total Events</span>
          <strong>{events.length}</strong>
          <small>Available on EventEase</small>
        </div>
        <div className="stat-card blue">
          <span>Total Bookings</span>
          <strong>{bookings.length}</strong>
          <small>Your booking activity</small>
        </div>
        <div className="stat-card green">
          <span>Confirmed</span>
          <strong>{bookings.length}</strong>
          <small>Successful bookings</small>
        </div>
        <div className="stat-card orange">
          <span>Categories</span>
          <strong>{categories}</strong>
          <small>Different event types</small>
        </div>
      </div>

      <div className="dashboard-bottom">
        <div>
          <h2>Recent Bookings</h2>
          {bookings.length === 0 ? (
            <p>No bookings available.</p>
          ) : (
            bookings.slice(-5).reverse().map((booking) => (
              <div className="recent-row" key={booking._id}>
                <span className="recent-icon">✦</span>
                <div>
                  <strong>{booking.event?.title}</strong>
                  <p>{booking.event?.date}</p>
                </div>
                <span className="confirmed">Confirmed</span>
              </div>
            ))
          )}
        </div>
        <div className="quick-card">
          <span className="eyebrow">GET STARTED</span>
          <h2>Find your next event.</h2>
          <p>Discover new experiences and make every moment count.</p>
          <Link to="/events" className="primary-btn">Explore Events →</Link>
        </div>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <EventEase />
    </BrowserRouter>
  );
}