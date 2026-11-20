function Banner() {
  return (
    <section className="banner container">
      <div className="banner-inner">
        <div className="banner-badge">
          <strong>FPT</strong>
          <small>Education</small>
          <span className="badge-vn">VIETNAM</span>
          <span className="badge-year">SINCE 1999</span>
        </div>
        <h1 className="banner-title">
          HỌC LẬP TRÌNH
          <br />
          HỌC APTECH
          <br />
          HỌC TẠI FPT
        </h1>
        <img className="banner-img" src="image/banner.png" alt="Learning programming at FPT Aptech" />
      </div>
    </section>
  )
}

export default Banner
