'use client';

import { useEffect, useState } from 'react';

/** Current year, filled in on the client so the prerendered HTML never bakes in a stale date. */
export default function Year() {
  const [y, setY] = useState(2026);
  useEffect(() => setY(new Date().getFullYear()), []);
  return <>{y}</>;
}
