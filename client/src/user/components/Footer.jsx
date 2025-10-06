import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row text-center text-md-start">
          {/* Cột 1 - Giới thiệu công ty */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3 text-uppercase">
              <span style={{ borderBottom: "2px solid #7B61FF" }}>Harubeo</span>
            </h5>
            <p>
              Harubeo Food chuyên cung cấp các món ăn chất lượng cao, phục vụ khách hàng nhanh chóng và tiện lợi.
              Chúng tôi hướng tới việc mang lại trải nghiệm ẩm thực tuyệt vời nhất cho bạn.
            </p>
          </div>

          {/* Cột 2 - Giới thiệu */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold text-uppercase mb-3">Giới thiệu</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Về chúng tôi</a></li>
              <li><a href="#" className="text-light text-decoration-none">Khách hàng</a></li>
              <li><a href="#" className="text-light text-decoration-none">Đối tác</a></li>
              <li><a href="#" className="text-light text-decoration-none">Tuyển dụng</a></li>
              <li><a href="#" className="text-light text-decoration-none">Liên hệ</a></li>
            </ul>
          </div>

          {/* Cột 3 - About */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold text-uppercase mb-3">About</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Your Account</a></li>
              <li><a href="#" className="text-light text-decoration-none">Shipping Rates</a></li>
              <li><a href="#" className="text-light text-decoration-none">Help</a></li>
            </ul>
          </div>

          {/* Cột 4 - Liên hệ */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold text-uppercase mb-3">Liên hệ</h6>
            <ul className="list-unstyled">
              <li>📍 Trường Đại học Văn Lang</li>
              <li>📧 bao.2274802010056@vanlanguni.vn</li>
              <li>📞 +84 899 996 246</li>
            </ul>
          </div>
        </div>

        {/* Footer dưới */}
        <hr className="border-light" />
        <div className="text-center">
          © {new Date().getFullYear()} Copyright: <strong>TGB.VLU</strong>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
