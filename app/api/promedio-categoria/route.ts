import { NextResponse } from 'next/server';
import { conectarBD } from '@/lib/db';

export async function GET() {
  try {
    const conexion = await conectarBD();

    const consulta = `
      SELECT tipo AS categoria, AVG(precio) AS promedio
      FROM productos
      GROUP BY tipo
    `;

    const [resultado] = await conexion.execute(consulta);
    await conexion.end();

    return NextResponse.json(resultado);
  } catch (error) {
    console.log('Fallo al consultar promedio por categoria', error);
    return NextResponse.json({ error: 'No se pudo obtener la informacion' }, { status: 500 });
  }
}