import React from "react";
import { HashLink as Link } from "react-router-hash-link";
import "../styles/Home.css";

const Home = () => {
    return (
        <main className="home-page">
            <section className="hero-section">
                <div className="container hero-content">
                    <div className="hero-text">
                        <h1>Membangun Solusi Melalui <span>Teknologi & Kontrol</span></h1>
                        <p>
                            Saya adalah seorang pengembang sistem yang berfokus pada integrasi
                            perangkat keras dan perangkat lunak. Berpengalaman dalam menciptakan
                            sistem otomasi dan aplikasi mobile yang efisien.
                        </p>
                    </div>
                    <div className="hero-btns">
                        <Link smooth to="#about" className="btn btn-primary">Kenali Saya</Link>
                        <Link to={"/projects"} className="btn btn-secondary">Lihat Karya</Link>
                    </div>
                </div>
            </section>

            <section id="about" className="section about">
                <div className="container">
                    <div className="section-title">
                        <h2>Tentang Saya</h2>
                        <div className="underline"></div>
                    </div>
                    <div className="about-content">
                        <p>
                            Sebagai individu yang antusias di bidang teknik dan teknologi, 
                            saya memiliki dedikasi tinggi dalam menyelesaikan masalah kompleks 
                            melalui pendekatan data dan pemrograman. Saya percaya bahwa teknologi 
                            terbaik adalah teknologi yang memberikan dampak nyata bagi pengguna.
                        </p>
                    </div>
                </div>
            </section>

            <section className="section services bg-light">
                <div className="container">
                    <div className="section-title">
                        <h2>Layanan dan Keahlian</h2>
                        <div className="underline"></div>
                    </div>
                    <div className="services-grid">
                        <div className="service-card">
                            <div className="icon">📱</div>
                            <h3>Mobile Development</h3>
                            <p>Pengembangan aplikasi Android berbasis Java dan Kotlin dengan performa tinggi.</p>
                        </div>
                        <div className="service-card">
                            <div className="icon">⚙️</div>
                            <h3>Sistem Kontrol</h3>
                            <p>Perancangan sistem instrumentasi dan kontrol otomatis untuk kebutuhan industri.</p>
                        </div>
                        <div className="service-card">
                            <div className="icon">💻</div>
                            <h3>Software Engineering</h3>
                            <p>Pemrograman tingkat sistem menggunakan Python dan C++ untuk berbagai keperluan.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section skills">
                <div className="container">
                    <div className="section-title">
                        <h2>Tech Stack</h2>
                        <div className="underline"></div>
                    </div>
                    <div className="skills-flex">
                        <div className="skill-item">Android Studio</div>
                        <div className="skill-item">Kotlin / Java</div>
                        <div className="skill-item">Python</div>
                        <div className="skill-item">C++</div>
                        <div className="skill-item">PLC / SCADA</div>
                        <div className="skill-item">Git & GitHub</div>
                    </div>
                </div>
            </section>

            <section className="section cta">
                <div className="container">
                    <h2>Punya Proyek Menarik</h2>
                    <p>Mari berkolaborasi untuk mewujudkan ide Anda menjadi kenyataan.</p>
                    <Link to={"/contact"} className="btn btn-cta">Mari Konsultasi</Link>
                </div>
            </section>
        </main>
    );
};

export default Home;