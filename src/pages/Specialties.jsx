import React from "react";
import "../App.css";

const specialtiesData = [
  {
    id: 1,
    name: "Răng Hàm Mặt",
    icon: "🦷",
    desc: "Chăm sóc sức khỏe và thẩm mỹ răng miệng.",
  },
  {
    id: 2,
    name: "Tim Mạch",
    icon: "❤️",
    desc: "Chẩn đoán và điều trị các bệnh về tim.",
  },
  {
    id: 3,
    name: "Nội Tiết",
    icon: "🦋",
    desc: "Điều trị các rối loạn hormone và tiểu đường.",
  },
  {
    id: 4,
    name: "Tai Mũi Họng",
    icon: "👂",
    desc: "Điều trị các bệnh lý tai, mũi, họng.",
  },
  {
    id: 5,
    name: "Sản Phụ Khoa",
    icon: "👶",
    desc: "Chăm sóc sức khỏe phụ nữ và thai sản.",
  },
  {
    id: 6,
    name: "Mắt (Nhãn Khoa)",
    icon: "👁️",
    desc: "Điều trị các tật và bệnh về mắt.",
  },
];

function Specialties() {
  return (
    <div className="content-container page-specialties">
      <div className="section-header">
        <h1 className="page-title">🩺 Danh Sách Chuyên Khoa</h1>
        <p className="page-subtitle">
          Khám phá các dịch vụ y tế chất lượng tại HealthCare.
        </p>
      </div>

      <div className="specialties-grid">
        {specialtiesData.map((spec) => (
          <div key={spec.id} className="specialty-card">
            <div className="spec-icon">{spec.icon}</div>
            <h3 className="spec-name">{spec.name}</h3>
            <p className="spec-desc">{spec.desc}</p>
            <button className="view-doctors-btn">Xem bác sĩ chuyên khoa</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Specialties;
