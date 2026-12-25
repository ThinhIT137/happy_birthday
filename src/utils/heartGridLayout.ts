export interface HeartTileCell {
  readonly row: number;
  readonly col: number;
  readonly photoIndex: number;
  readonly tileIndex: number;
}

/**
 * 10x11 heart bitmap (69 active tiles) matching the heart photo mosaic silhouette.
 */
const HEART_MATRIX: readonly (readonly number[])[] = [
  [0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0],
  [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
];

export const HEART_GRID_COLS = 11;
export const HEART_GRID_ROWS = 10;

export function buildHeartTileCells(photoCount: number): readonly HeartTileCell[] {
  const cells: HeartTileCell[] = [];
  let tileIndex = 0;

  HEART_MATRIX.forEach((rowCells, row) => {
    rowCells.forEach((active, col) => {
      if (active === 1) {
        const photoIndex = photoCount > 0 ? tileIndex % photoCount : 0;
        cells.push({ row, col, photoIndex, tileIndex });
        tileIndex += 1;
      }
    });
  });

  return cells;
}
