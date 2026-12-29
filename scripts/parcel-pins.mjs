// Some exports omit PIN from zoning but retain it on the same parcel geometries.
export function restoreParcelPins(zoning, parcels) {
  if (!zoning.length || zoning.some(row => Object.hasOwn(row.properties, 'PIN'))) return;
  const byId = new Map(parcels.map(row => [row.properties.fid, row]));
  const pins = zoning.map(row => {
    const id = row.properties.fid;
    const source = byId.get(id);
    if (id == null || id === '' || !source || byId.size !== parcels.length ||
        source.properties.ADDRESS !== row.properties.ADDRESS ||
        JSON.stringify(source.geometry) !== JSON.stringify(row.geometry) ||
        !Object.hasOwn(source.properties, 'PIN') ||
        (source.properties.PIN !== null && typeof source.properties.PIN !== 'string')) {
      throw new Error('County Zoning needs PINs or exactly matching Undeveloped Parcels.');
    }
    return source.properties.PIN;
  });
  if (new Set(zoning.map(row => row.properties.fid)).size !== zoning.length || !pins.some(Boolean)) {
    throw new Error('Check the parcel IDs and PINs in the export.');
  }
  zoning.forEach((row, index) => { row.properties.PIN = pins[index]; });
}
