

/// Determine the winner on a flattened size×size Tic‑Tac‑Toe board (row‑major).
/// Returns the winning mark (e.g. 'X' or 'O') 
// if any full row, column, or diagonal is occupied by the same non‑empty value;
//  otherwise returns null.
// Đặt bên ngoài component GameBoard, nhưng trong cùng file .jsx
export default function calculateWinner(board, size) {
  
  // --- PHẦN 1: KIỂM TRA NGƯỜI THẮNG ---
  // Logic kiểm tra thắng của bạn vốn đã đúng, 
  // chúng ta chỉ cần xóa logic 'isFullFiled' ra khỏi nó.

  // 1. Kiểm tra tất cả các Hàng
  for (let r = 0; r < size; r++) {
    const firstCell = board[r * size]; 
    if (!firstCell) continue; 

    let isRowWin = true;
    for (let c = 1; c < size; c++) {
      if (board[r * size + c] !== firstCell) {
        isRowWin = false;
        break;
      }
    }
    if (isRowWin) return firstCell; // Thắng -> return ngay
  }

  // 2. Kiểm tra tất cả các Cột
  for (let c = 0; c < size; c++) {
    const firstCell = board[c]; 
    if (!firstCell) continue;

    let isColWin = true;
    for (let r = 1; r < size; r++) {
      if (board[r * size + c] !== firstCell) {
        isColWin = false;
        break;
      }
    }
    if (isColWin) return firstCell; // Thắng -> return ngay
  }

  // 3. Kiểm tra Đường chéo chính (Top-Left -> Bottom-Right)
  const diag1First = board[0];
  if (diag1First) {
    let isDiag1Win = true;
    for (let i = 1; i < size; i++) {
      if (board[i * size + i] !== diag1First) {
        isDiag1Win = false;
        break;
      }
    }
    if (isDiag1Win) return diag1First; // Thắng -> return ngay
  }

  // 4. Kiểm tra Đường chéo phụ (Top-Right -> Bottom-Left)
  const diag2First = board[size - 1];
  if (diag2First) {
    let isDiag2Win = true;
    for (let i = 1; i < size; i++) {
      if (board[i * size + (size - 1 - i)] !== diag2First) {
        isDiag2Win = false;
        break;
      }
    }
    if (isDiag2Win) return diag2First; // Thắng -> return ngay
  }

  // --- PHẦN 2: KIỂM TRA HÒA (DRAW) ---
  // Nếu code chạy được đến đây, nghĩa là KHÔNG AI THẮNG.
  // Bây giờ ta kiểm tra xem bàn cờ đã đầy (hòa) hay chưa.
  
  if (board.includes(null)) {
    // Vẫn còn ô trống (null), game tiếp tục
    return null; 
  } else {
    // Không còn ô trống VÀ không ai thắng -> HÒA
    return 'Draw';
  }
}