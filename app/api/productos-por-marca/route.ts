import { NextResponse } from 'next/server';
import { conectarBD } from '@/lib/db';

export async function GET() {
  try {
    const conexion = await conectarBD();

    const consulta = `
      SELECT sector AS marca, COUNT(*) AS cantidad
      FROM productos
      WHERE sector IS NOT NULL AND sector != ''
      GROUP BY sector
      ORDER BY cantidad DESC
    `;

    const [resultado] = await conexion.execute(consulta);
    await conexion.end();

    return NextResponse.json(resultado);
  } catch (error) {
    console.log('Fallo al consultar productos por marca', error);
    return NextResponse.json({ error: 'No se pudo obtener la informacion' }, { status: 500 });
  }
}