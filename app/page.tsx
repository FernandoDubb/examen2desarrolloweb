'use client';

import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

type FilaCategoria = { categoria: string; promedio: number };
type FilaMarca = { marca: string; cantidad: number };

export default function Home() {
  const [listaCategorias, setListaCategorias] = useState<FilaCategoria[]>([]);
  const [listaMarcas, setListaMarcas] = useState<FilaMarca[]>([]);

  useEffect(() => {
    async function cargarDatos() {
      const resCategorias = await fetch('/api/promedio-categoria');
      const datosCategorias = await resCategorias.json();
      setListaCategorias(datosCategorias);

      const resMarcas = await fetch('/api/productos-por-marca');
      const datosMarcas = await resMarcas.json();
      setListaMarcas(datosMarcas);
    }

    cargarDatos();
  }, []);

  const principales = listaMarcas.slice(0, 5);
  let restoCantidad = 0;
  for (let i = 5; i < listaMarcas.length; i++) {
    restoCantidad = restoCantidad + Number(listaMarcas[i].cantidad);
  }

  const marcasParaGrafico = restoCantidad > 0
    ? [...principales, { marca: 'Otros', cantidad: restoCantidad }]
    : principales;

  const dataGraficoLineal = {
    labels: listaCategorias.map((item) => item.categoria),
    datasets: [
      {
        label: 'Promedio de precio',
        data: listaCategorias.map((item) => item.promedio),
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
      },
    ],
  };

  const dataGraficoPie = {
    labels: marcasParaGrafico.map((item) => item.marca),
    datasets: [
      {
        label: 'Cantidad de productos',
        data: marcasParaGrafico.map((item) => item.cantidad),
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
          '#C9CBCF',
        ],
      },
    ],
  };

  return (
    <main style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '30px' }}>
        Dashboard de Productos - Examen Parcial II
      </h1>

      <section style={{ marginBottom: '60px' }}>
        <h2 style={{ marginBottom: '15px' }}>Valor promedio por categoria</h2>
        {listaCategorias.length > 0 ? (
          <Line data={dataGraficoLineal} />
        ) : (
          <p>Cargando datos...</p>
        )}
      </section>

      <section>
        <h2 style={{ marginBottom: '15px' }}>Productos por marca (top 5)</h2>
        {listaMarcas.length > 0 ? (
          <Pie data={dataGraficoPie} />
        ) : (
          <p>Cargando datos...</p>
        )}
      </section>
    </main>
  );
}