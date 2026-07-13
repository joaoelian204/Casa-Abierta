import React, { useState, useEffect, useMemo } from 'react';
import Chart from 'react-apexcharts';
import { motion, useInView } from 'framer-motion';

export default function Chapter1() {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  // Count animation up to 959
  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = 959;
      const duration = 2000; // ms
      const startTime = performance.now();

      const animateCount = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOutQuad = progress * (2 - progress);
        const current = Math.round(easeOutQuad * end);

        setCount(current);

        if (progress < 1) {
          requestAnimationFrame(animateCount);
        }
      };

      requestAnimationFrame(animateCount);
    }
  }, [isInView]);

  const series = [
    { name: 'Empleo Adecuado (%)', type: 'line', data: [43.2, 43.26, 39.18, 42.97, 44.05, 45.86, 45.35, 47.84, 45.53, 40.34] },
    { name: 'Homicidios (Casos)', type: 'area', data: [2301, 2479, 2187, 2330, 2106, 1706, 1314, 1310, 1050, 959] }
  ];

  const options = useMemo(() => {
    return {
      theme: { mode: 'dark' },
      chart: {
        background: 'transparent',
        foreColor: '#f3ede2',
        fontFamily: 'Inter, sans-serif',
        toolbar: { show: false },
        // RESOLVED: Removed color array to let ApexCharts default to series colors, preventing engine parsing crashes
        dropShadow: {
          enabled: true,
          enabledOnSeries: [0, 1],
          top: 0,
          left: 0,
          blur: 8,
          opacity: 0.55
        }
      },
      grid: { borderColor: 'rgba(255,255,255,0.04)' },
      colors: ['#00f5cc', '#ff3366'],
      stroke: { width: [4, 3], curve: 'smooth' },
      fill: {
        type: ['solid', 'gradient'],
        gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.01, stops: [0, 90] }
      },
      labels: ['2007', '2008', '2009', '2010', '2011', '2012', '2013', '2014', '2015', '2016'],
      xaxis: {
        axisBorder: { show: false },
        axisTicks: { show: false }
      },
      yaxis: [
        { title: { text: 'Empleo (%)', style: { color: '#00f5cc' } }, labels: { style: { colors: '#00f5cc' } } },
        { opposite: true, title: { text: 'Homicidios', style: { color: '#ff3366' } }, labels: { style: { colors: '#ff3366' } } }
      ],
      tooltip: {
        theme: 'dark',
        x: { show: true },
        marker: { show: true }
      }
    };
  }, []);

  return (
    <section className="panel" id="p1" ref={ref}>
      <div className="noise"></div>
      <div className="wm">07</div>
      
      <div className="psplit">
        <motion.div 
          className="pleft"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="tag" style={{ color: 'var(--teal)', borderColor: 'rgba(0, 245, 204, 0.3)' }}>
            Capítulo 1 &middot; 2007 &ndash; 2016
          </span>
          <div className="hl" style={{ background: 'var(--teal)', boxShadow: '0 0 8px var(--teal)' }}></div>
          <h2 className="ptitle" style={{ color: 'var(--teal)' }}>EL ESCUDO<br />SOCIAL</h2>
          <p className="pdesc">
            La seguridad no es un milagro policial, sino el reflejo de la salud económica. En esta década, Ecuador edificó una red de contención social. Los datos demuestran que en diciembre de 2014, el Empleo Adecuado nacional tocó un sólido <strong>49.28%</strong>. Al haber oportunidades formales, el crimen organizado no tenía espacio para echar raíces.
          </p>
          <div className="srow">
            <div className="scard" style={{ borderColor: 'rgba(0, 245, 204, 0.15)' }}>
              <div className="sn" style={{ color: 'var(--teal)' }}>49.28%</div>
              <div className="sl">Empleo Pleno (2014)</div>
            </div>
            <div className="scard" style={{ borderColor: 'rgba(255, 51, 102, 0.15)' }}>
              <div className="sn" style={{ color: 'var(--red)' }}>
                {count.toLocaleString('es')}
              </div>
              <div className="sl">Homicidios (Mínimo 2016)</div>
            </div>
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
            {isInView && (
              <Chart options={options} series={series} type="line" height={330} />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
