import React from "react";
import { Link } from "react-router-dom";
import "../styles/Projects.css"

const Projects = () => {
    const projects = [
        {
            id: 1,
            link: "#",
            image: "https://via.placeholder.com/600x400",
            category: "Mobile Apps",
            title: "Smart Home Controller",
            description: "Aplikasi Android untuk mengontrol perangkat rumah tangga berbasis IoT menggunakan protokol MQTT.",
            tags: ["Kotlin", "Firebase", "ESP32"]
        },
        {
            id: 2,
            link: "#",
            image: "https://via.placeholder.com/600x400",
            category: "System Control",
            title: "Automated Filling Machine",
            description: "Sistem pengisian cairan otomatis berbasis PLC dan SCADA untuk optimasi lini produksi industri.",
            tags: ["C++", "PLC", "HMI Design"]
        },
        {
            id: 3,
            link: "#",
            image: "https://via.placeholder.com/600x400",
            category: "Web App",
            title: "Inventory Management",
            description: "Sistem manajemen stok barang real-time dengan fitur laporan analitik dan manajemen supplier.",
            tags: ["React.js", "Node.js", "PostgreSQL"]
        },
        {
            id: 4,
            link: "#",
            image: "https://via.placeholder.com/600x400",
            category: "Desktop App",
            title: "Data Acquisition System",
            description: "Software monitoring data sensor suhu dan kelembaban dalam skala besar untuk gudang farmasi.",
            tags: ["Python", "PyQt5", "SQLite"]
        }
    ];

    return (
        <main className="projects-page">
            <section className="projects-header">
                <div className="container">
                    <h1>Koleksi <span>Proyek</span></h1>
                    <p>
                        Berikut adalah beberapa karya pilihan yang menunjukkan keahlian 
                        saya dalam pengembangan software dan sistem kontrol.
                    </p>
                </div>
            </section>

            <section className="section projects-gallery">
                <div className="container">
                    {projects.map((project) => (
                        <div key={project.id} className="project-card">
                            <div className="project-img">
                                <img src={project.image} alt={`Project ${project.id}`} />
                                <div className="project-overlay">
                                    <Link to={project.link} className="btn-view">Detail Proyek</Link>
                                </div>
                            </div>
                            <div className="project-info">
                                <span className="category">{project.category}</span>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="tags">
                                    <span>{project.tags[0]}</span>
                                    <span>{project.tags[1]}</span>
                                    <span>{project.tags[2]}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default Projects;