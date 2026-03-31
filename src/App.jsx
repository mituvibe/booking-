import React from "react";
import "./App.css";

// Dữ liệu mẫu cho danh sách bác sĩ (có thể thay bằng API sau này)
const doctorsData = [
  {
    id: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=400&q=80",
    specialty: "Răng Hàm Mặt",
    name: "BS. Lê Văn Tùng",
    qualification: "Tiến sĩ",
  },
  {
    id: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=400&q=80",
    specialty: "Tim Mạch",
    name: "BS. Nguyễn Thị Lan",
    qualification: "Bác sĩ chuyên khoa I",
  },
  {
    id: 3,
    imageUrl:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=400&q=80",
    specialty: "Nội Tiết",
    name: "BS. Trần Minh Quân",
    qualification: "Bác sĩ chuyên khoa II",
  },
  {
    id: 4,
    imageUrl:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=400&q=80",
    specialty: "Tai Mũi Họng",
    name: "BS. Phạm Hồng Anh",
    qualification: "Tiến sĩ",
  },
];

function App() {
  return (
    <div className="health-app">
      {/* HEADER */}
      <header className="header">
        <div className="header-logo">
          <div className="logo-icon">H</div>
          <span className="logo-text">HealthCare</span>
        </div>
        <nav className="header-nav">
          <a href="#home" className="active">
            <span className="icon">🏠</span> Trang chủ
          </a>
          <a href="#appointment">
            <span className="icon">📅</span> Lịch hẹn
          </a>
          <a href="#specialties">
            <span className="icon">🩺</span> Chuyên khoa
          </a>
        </nav>
        <div className="header-auth">
          <button className="signup-btn">Sign Up</button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <div className="content-container">
          {/* Section: Hero/Search */}
          <section className="hero-section">
            <h1 className="hero-title">Đặt Lịch Khám Bệnh Trực Tuyến</h1>
            <p className="hero-subtitle">
              Kết nối với các bác sĩ chuyên khoa hàng đầu - Đặt lịch nhanh chóng
              và tiện lợi
            </p>
            <div className="search-bar">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Tìm kiếm bác sĩ hoặc chuyên khoa..."
              />
            </div>
          </section>

          {/* Section: Statistics Cards */}
          <section className="stats-section">
            <div className="stat-card stat-blue">
              <div className="stat-icon">🎓</div>
              <div className="stat-number">50+</div>
              <p className="stat-text">Bác sĩ chuyên khoa</p>
            </div>
            <div className="stat-card stat-cyan">
              <div className="stat-icon">📅</div>
              <div className="stat-number">10,000+</div>
              <p className="stat-text">Lượt đặt khám</p>
            </div>
            <div className="stat-card stat-green">
              <div className="stat-icon">⭐</div>
              <div className="stat-number">4.9/5</div>
              <p className="stat-text">Đánh giá trung bình</p>
            </div>
          </section>

          {/* Section: Doctor Team */}
          <section className="doctor-section">
            <div className="section-header">
              <h2 className="section-title">Đội Ngũ Bác Sĩ</h2>
              <span className="doctor-count">
                {doctorsData.length} bác sĩ có sẵn
              </span>
            </div>
            <div className="doctor-grid">
              {doctorsData.map((doc) => (
                <div key={doc.id} className="doctor-card">
                  <div className="doctor-image">
                    <img src={doc.imageUrl} alt={doc.name} />
                  </div>
                  <div className="doctor-info">
                    <span className="doctor-specialty">{doc.specialty}</span>
                    <h4 className="doctor-name">{doc.name}</h4>
                    <p className="doctor-qualification">{doc.qualification}</p>
                    <button className="book-btn">Đặt lịch ngay</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <p>
            &copy; 2026 HealthCare VN. Bản quyền thuộc về Công ty TNHH Giải pháp
            Y tế Số.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
