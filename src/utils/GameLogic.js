// src/utils/GameLogic.js

// Sửa đổi lớn: Hàm này giờ trả về một OBJECT:
// { winner: 'X', line: [0, 1, 2] }
// { winner: 'Draw', line: null }
// { winner: null, line: null }

export default function calculateWinner(board, size) {
  
  // --- PHẦN 1: KIỂM TRA NGƯỜI THẮNG ---

  // 1. Kiểm tra tất cả các Hàng
  for (let r = 0; r < size; r++) {
    const firstCell = board[r * size];
    if (!firstCell) continue;

    let winningLine = [r * size]; // Bắt đầu lưu lại đường thắng
    let isRowWin = true;

    for (let c = 1; c < size; c++) {
      const currentCellIndex = r * size + c;
      if (board[currentCellIndex] !== firstCell) {
        isRowWin = false;
        break;
      }
      winningLine.push(currentCellIndex); // Thêm ô vào đường thắng
    }
    if (isRowWin) return { winner: firstCell, line: winningLine };
  }

  // 2. Kiểm tra tất cả các Cột
  for (let c = 0; c < size; c++) {
    const firstCell = board[c];
    if (!firstCell) continue;

    let winningLine = [c];
    let isColWin = true;

    for (let r = 1; r < size; r++) {
      const currentCellIndex = r * size + c;
      if (board[currentCellIndex] !== firstCell) {
        isColWin = false;
        break;
      }
      winningLine.push(currentCellIndex);
    }
    if (isColWin) return { winner: firstCell, line: winningLine };
  }

  // 3. Kiểm tra Đường chéo chính (Top-Left -> Bottom-Right)
  const diag1First = board[0];
  if (diag1First) {
    let winningLine = [0];
    let isDiag1Win = true;
    for (let i = 1; i < size; i++) {
      const currentCellIndex = i * size + i;
      if (board[currentCellIndex] !== diag1First) {
        isDiag1Win = false;
        break;
      }
      winningLine.push(currentCellIndex);
    }
    if (isDiag1Win) return { winner: diag1First, line: winningLine };
  }

  // 4. Kiểm tra Đường chéo phụ (Top-Right -> Bottom-Left)
  const diag2First = board[size - 1];
  if (diag2First) {
    let winningLine = [size - 1];
    let isDiag2Win = true;
    for (let i = 1; i < size; i++) {
      const currentCellIndex = i * size + (size - 1 - i);
      if (board[currentCellIndex] !== diag2First) {
        isDiag2Win = false;
        break;
      }
      winningLine.push(currentCellIndex);
    }
    if (isDiag2Win) return { winner: diag2First, line: winningLine };
  }

  // --- PHẦN 2: KIỂM TRA HÒA (DRAW) ---
  if (board.includes(null)) {
    return { winner: null, line: null }; // Game tiếp tục
  } else {
    return { winner: 'Draw', line: null }; // Game hòa
  }
}