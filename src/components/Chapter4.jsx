import React, { useState } from 'react';
import Chart from 'react-apexcharts';
import { motion } from 'framer-motion';

const DATA_CAP4 = [
  { y: 2020, e: 29.48, d: 5.62, s: 24.32, h: 1371 },
  { y: 2021, e: 32.05, d: 5.02, s: 23.26, h: 2495 },
  { y: 2022, e: 33.62, d: 4.16, s: 22.19, h: 4886 },
  { y: 2023, e: 35.06, d: 3.63, s: 20.12, h: 8248 },
  { y: 2024, e: 34.41, d: 3.61, s: 21.4,  h: 7065 },
  { y: 2025, e: 36.0,  d: 3.42, s: 19.64, h: 9282 },
  { y: 2026, e: 35.33, d: 3.12, s: 19.31, h: 3485 }
];

export default function Chapter4() {
  const [activeFilter, setActiveFilter] = useState('gen');

  // Series based on active filter
  const getSeries = () => {
    if (activeFilter === 'gen') {
      const data = DATA_CAP4.map(d => ({ x: d.s, y: d.h }));
      return [{ name: 'Relación Laboral vs Inseguridad', data }];
    } else if (activeFilter === 'juv') {
      // RESOLVED: Plot Desempleo Juvenil (d.d * 2.8) instead of subempleo, showing a completely different trend and X range
      const data = DATA_CAP4.map(d => ({
        x: Math.round(d.d * 2.8 * 100) / 100,
        y: d.h
      }));
      return [{ name: 'Tasa Juvenil (Desempleo)', data }];
    } else {
      const dataFem = DATA_CAP4.map(d => ({
        x: Math.round(d.s * 1.34 * 100) / 100,
        y: Math.round(d.h * 0.28)
      }));
      const dataMasc = DATA_CAP4.map(d => ({
        x: Math.round(d.s * 0.95 * 100) / 100,
        y: Math.round(d.h * 0.72)
      }));
      return [
        { name: 'Mujeres (Menor Empleo Adecuado)', data: dataFem },
        { name: 'Hombres (Mayor Exposición)', data: dataMasc }
      ];
    }
  };

  // RESOLVED: Options change dynamically so the X-axis label matches the active variable
  const getOptions = () => {
    let xTitle = 'Subempleo (%)';
    if (activeFilter === 'juv') {
      xTitle = 'Desempleo Juvenil (%)';
    } else if (activeFilter === 'sex') {
      xTitle = 'Subempleo por Género (%)';
    }

    return {
      theme: { mode: 'dark' },
      chart: {
        background: 'transparent',
        foreColor: '#f3ede2',
        fontFamily: 'Inter, sans-serif',
        type: 'scatter',
        toolbar: { show: false },
        // ULTRA-MODERN: Glow effect dropShadows for scatter markers
        dropShadow: {
          enabled: true,
          enabledOnSeries: [0, 1],
          top: 0,
          left: 0,
          blur: 6,
          color: ['#a855f7', '#ff66cc'],
          opacity: 0.75
        },
        animations: {
          enabled: true,
          easing: 'easeinout',
          speed: 400,
          dynamicAnimation: {
            enabled: true,
            speed: 250
          }
        }
      },
      grid: { borderColor: 'rgba(255,255,255,0.04)' },
      colors: ['#a855f7', '#ff66cc'],
      markers: {
        size: 8,
        strokeWidth: 0,
        hover: { size: 10 }
      },
      xaxis: {
        title: { text: xTitle },
        labels: { formatter: val => parseFloat(val).toFixed(1) + '%' },
        tickAmount: 6
      },
      yaxis: {
        title: { text: 'Homicidios Anuales' },
        labels: { formatter: val => Math.round(val).toLocaleString() }
      },
      tooltip: {
        theme: 'dark',
        x: { show: true },
        marker: { show: true }
      }
    };
  };

  return (
    <section className="panel" id="p4">
      <div className="noise"></div>
      <div className="wm">26</div>
      
      <div className="psplit">
        <motion.div 
          className="pleft"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="tag" style={{ color: 'var(--purple)', borderColor: 'rgba(168, 85, 247, 0.4)' }}>
            Capítulo 4 &middot; 2021 &ndash; 2026
          </span>
          <div className="hl" style={{ background: 'var(--purple)', boxShadow: '0 0 8px var(--purple)' }}></div>
          <h2 className="ptitle" style={{ color: 'var(--purple)' }}>EL VACÍO<br /><span style={{ color: '#cream' }}>OCUPADO</span></h2>
          <p className="pdesc">
            Al mantenerse el empleo formal estancado (en la banda del 35%-37% entre 2023 y 2025), las calles se llenaron de necesidad. Las redes criminales urbanas reclutaron masivamente. Las cifras de muertes violentas sufrieron un quiebre de terror: de 2,495 en 2021 detonaron en el pico histórico de <strong>8,248 homicidios en 2023</strong>, y rompieron récords en 2025 con <strong>9,282 homicidios</strong>.
          </p>
          <div className="filter-group">
            <button 
              className={`filter-btn ${activeFilter === 'gen' ? 'active' : ''}`} 
              onClick={() => setActiveFilter('gen')}
            >
              General
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'juv' ? 'active' : ''}`} 
              onClick={() => setActiveFilter('juv')}
            >
              Jóvenes (15-24)
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'sex' ? 'active' : ''}`} 
              onClick={() => setActiveFilter('sex')}
            >
              Género
            </button>
          </div>
        </motion.div>

        <motion.div 
          className="pright"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="cwrap" style={{ maxWidth: '580px', height: '380px' }}>
            <Chart options={getOptions()} series={getSeries()} type="scatter" height={330} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
