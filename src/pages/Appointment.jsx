import React, { useState } from "react";
import "../App.css";

function Appointment() {
  // Quản lý thông tin form bằng state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    reason: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Thông tin đặt lịch:", formData);
    alert("Cảm ơn bạn đã đặt lịch! Chúng tôi sẽ liên hệ lại sớm nhất.");
    // Xóa dữ liệu form sau khi gửi
    setFormData({ name: "", phone: "", date: "", time: "", reason: "" });
  };

  return (
    <div className="content-container page-appointment">
      <div className="section-header">
        <h1 className="page-title">📅 Đặt Lịch Hẹn Khám</h1>
        <p className="page-subtitle">
          Vui lòng điền đầy đủ thông tin để được hỗ trợ nhanh nhất.
        </p>
      </div>

      <div className="appointment-layout">
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Họ và Tên (*)</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="Ví dụ: Nguyễn Văn A"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Số điện thoại (*)</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                placeholder="09xx xxx xxx"
              />
            </div>
            <div className="form-group">
              <label>Ngày khám (*)</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Khung giờ dự kiến</label>
            <select
              name="time"
              value={formData.time}
              onChange={handleInputChange}
            >
              <option value="">Chọn giờ...</option>
              <option value="08:00 - 09:00">Sáng (08:00 - 09:00)</option>
              <option value="09:00 - 10:00">Sáng (09:00 - 10:00)</option>
              <option value="14:00 - 15:00">Chiều (14:00 - 15:00)</option>
              <option value="15:00 - 16:00">Chiều (15:00 - 16:00)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Lý do khám (Triệu chứng)</label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleInputChange}
              rows="4"
              placeholder="Ghi ngắn gọn các triệu chứng bạn đang gặp phải..."
            ></textarea>
          </div>

          <button type="submit" className="submit-booking-btn">
            Gửi yêu cầu đặt lịch
          </button>
        </form>

        <div className="booking-info-card">
          <h4>📌 Lưu ý quan trọng</h4>
          <ul>
            <li>
              Lịch đặt của bạn chỉ có hiệu lực sau khi nhân viên y tế gọi điện
              xác nhận.
            </li>
            <li>Vui lòng đến trước 15 phút so với giờ hẹn để làm thủ tục.</li>
            <li>
              Hỗ trợ khẩn cấp: <strong>1900 xxxx</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Appointment;
