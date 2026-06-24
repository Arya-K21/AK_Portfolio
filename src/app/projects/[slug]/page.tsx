"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { projects } from "../data";
import styles from "./detail.module.css";
import { motion } from "framer-motion";

export default function ProjectDetail() {
  const params = useParams();
  const slug = params.slug;

  // ========================================
  // FIND PROJECT BY SLUG
  // This automatically loads the project data from data.ts
  // You don't need to edit this section
  // ========================================
  const project = projects.find((p) => p.slug === slug);

  // ========================================
  // 404 FALLBACK
  // Shows if project slug doesn't exist
  // ========================================
  if (!project) {
    return (
      <div className={styles.container}>
        <h1>Project Not Found</h1>
        <Link href="/projects" className={styles.backLink}>&larr; Back to Projects</Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className={styles.container}
    >
      {/* ========================================
          BACK BUTTON
          Returns user to projects page
          ======================================== */}
      <Link href="/projects" className={styles.backLink}>
        &larr; Back to Projects
      </Link>

      {/* ========================================
          PROJECT HEADER
          Shows: Title, Year, Role, Description, Tech Stack
          Data comes from data.ts automatically
          ======================================== */}
      <header className={styles.header}>
        {/* PROJECT TITLE - Auto-loaded from data.ts */}
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className={styles.title}
        >
          {project.title}
        </motion.h1>
        
        {/* METADATA - Year and Role */}
        <div className={styles.meta}>
          <span>{project.year}</span>
          <span>{project.role}</span>
        </div>

        {/* TECH STACK TAGS - Moved up for better hierarchy */}
        <div className={styles.techStack} style={{ marginTop: '1rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
          {project.techStack.map((tech) => (
            <span key={tech} className={styles.techTag}>{tech}</span>
          ))}
        </div>

        {/* PROJECT DESCRIPTION - Auto-loaded from data.ts */}
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className={styles.description}
        >
          {project.description}
        </motion.p>

        {/* PROJECT ABSTRACT - Rendered if available */}
        {project.abstract && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25 }}
            className={styles.abstract}
            style={{ marginTop: '1.5rem', padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', borderLeft: '4px solid var(--accent)' }}
          >
            <h3 style={{ fontFamily: 'var(--font-outfit)', fontSize: '1.2rem', marginBottom: '0.75rem' }}>Abstract</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '0.95rem', textAlign: 'left' }}>{project.abstract}</p>
          </motion.div>
        )}
        
        {/* GITHUB LINK - Only shows if githubUrl exists in data.ts */}
        {project.githubUrl && (
             <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                View on GitHub
             </a>
        )}

        {/* READ BOOK BUTTON - Only shows if bookUrl exists (Publications) */}
        {project.bookUrl && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35 }}
            style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}
          >
            {project.bookPage && (
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '0.85rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                margin: 0,
              }}>
                📖 Chapter available on page {project.bookPage} of the book
              </p>
            )}
            <a
              href={project.bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.85rem 2.2rem',
                background: 'linear-gradient(135deg, var(--accent), #a78bfa)',
                color: '#fff',
                borderRadius: '50px',
                fontFamily: 'var(--font-outfit)',
                fontWeight: 600,
                fontSize: '0.95rem',
                letterSpacing: '0.03em',
                textDecoration: 'none',
                boxShadow: '0 4px 24px rgba(139, 92, 246, 0.35)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 32px rgba(139, 92, 246, 0.5)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 24px rgba(139, 92, 246, 0.35)';
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              Read Book
            </a>
          </motion.div>
        )}
      </header>

      {/* ========================================
          PROJECT GALLERY / IMAGES
          
          HOW TO ADD YOUR PROJECT IMAGES:
          
          1. Add images to: /public/projects/[project-slug]/
             Example: /public/projects/fintech-dashboard/image1.png
          
          2. Replace the placeholder array below with your images:
             
             Example:
             const projectImages = [
               "/projects/fintech-dashboard/hero.png",
               "/projects/fintech-dashboard/dashboard.png",
               "/projects/fintech-dashboard/mobile.png",
               "/projects/fintech-dashboard/details.png"
             ];
          
          3. Then map over them like this:
             {projectImages.map((img, i) => (
               <motion.div key={i} className={styles.galleryItem}>
                 <img src={img} alt={`${project.title} screenshot ${i + 1}`} />
               </motion.div>
             ))}
          
          CURRENT: Shows 4 placeholder boxes
          ======================================== */}
      {/* ========================================
          PROJECT GALLERY / IMAGES
          (Hidden for Publications and specific projects)
          ======================================== */}
      {project.domain !== "Publications" && project.slug !== "space-debris-dashboard" && project.slug !== "windows-clone" && (
        <section>
          <h3 style={{ fontFamily: 'var(--font-outfit)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>Project Gallery</h3>
          <div className={styles.galleryGrid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div 
                key={i} 
                className={styles.galleryItem}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <img 
                  src={`/projects/${project.slug}/${i}.png`} 
                  alt={`${project.title} image ${i}`} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    // Automatically hide this frame if the image doesn't exist
                    (e.target as HTMLImageElement).parentElement!.style.display = 'none';
                  }}
                />
              </motion.div>
            ))}
          </div>
        </section>
      )}



      {/* ========================================
          ADDITIONAL SECTIONS (OPTIONAL)
          
          You can add more sections here:
          
          - Project Overview
          - Design Process
          - Challenges & Solutions
          - Results/Impact
          - User Feedback
          
          Example:
          <section className={styles.section}>
            <h2>Design Process</h2>
            <p>Describe your design process here...</p>
          </section>
          ======================================== */}

    </motion.div>
  );
}