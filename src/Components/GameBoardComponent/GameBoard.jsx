// src/Components/GameBoardComponent/GameBoard.jsx

import GameBoardStyle from './GameBoard.module.css'
import ObjectButton from '../ButtonComponent/ObjectButton.jsx'
import { useState } from "react"
// Đảm bảo import hàm calculateWinner đã sửa ở trên
import calculateWinner from '../../utils/GameLogic.js'

// -----------------------------------------------------------------
// BẮT ĐẦU PHẦN TÁI CẤU TRÚC (REFACTOR)
// -----------------------------------------------------------------

// GameBoard giờ sẽ quản lý tất cả state, bao gồm cả lịch sử
export default function GameBoard({size = 3}){
    //Set up the size of Game board with default size is 3x3
    // Biến này vẫn giữ nguyên
    const sizeCheck = (size < 3) ? 3 : size;
    const boardSize = (sizeCheck * sizeCheck);

    // --- STATE MỚI ---
    // State 1: Quản lý toàn bộ lịch sử (history)
    // Thay vì chỉ lưu 'board', ta lưu 'history'
    const [history, setHistory] = useState([
        { 
            board: Array(boardSize).fill(null), // Trạng thái bàn cờ
            location: null // Vị trí (row, col) của nước đi (Yêu cầu #5)
        }
    ]);
    
    // State 2: Đang ở nước đi thứ mấy
    const [currentMove, setCurrentMove] = useState(0);

    // State 3: Sắp xếp lịch sử tăng hay giảm (Yêu cầu #3)
    const [isSortAscending, setIsSortAscending] = useState(true);

    // --- BIẾN SUY LUẬN (Derived Variables) ---
    // Không cần dùng isXNext state nữa, ta suy luận từ currentMove
    // True = X next, False = O next
    const isXNext = currentMove % 2 === 0;

    // 'board' giờ là 'currentBoard', được lấy từ history
    const currentBoard = history[currentMove].board;

    // --- SỬA LỖI ALERT (Yêu cầu #1) ---
    // Ta tính toán người thắng ở *mỗi lần render*, không phải trong 'handleClick'
    // Điều này đảm bảo UI render trước, status cập nhật sau.
    const { winner, line: winningLine } = calculateWinner(currentBoard, sizeCheck);

    let status;
    if (winner === 'Draw') {
        status = "Kết quả: Hòa!"; // Yêu cầu #4
    } else if (winner) {
        status = "Người chiến thắng: " + winner;
    } else {
        status = "Lượt tiếp theo: " + (isXNext ? 'X' : 'O');
    }
    // (Biến 'status' này sẽ được render trong JSX ở dưới)


    // --- HÀM MỚI: Quản lý History ---
    // (Đây là logic từ component 'Game' trong ví dụ)
    // Hàm này được gọi bởi 'handleClick'
    function handlePlay(nextBoard, index) {
        // Tính toán vị trí (row, col) cho lịch sử (Yêu cầu #5)
        const row = Math.floor(index / sizeCheck) + 1;
        const col = (index % sizeCheck) + 1;

        const nextHistory = [
            ...history.slice(0, currentMove + 1), 
            {
                board: nextBoard,
                location: { row, col } // Lưu vị trí
            }
        ];
        
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);
    }
    
    // 3. Hàm xử lý khi một ô được click (ĐÃ CẬP NHẬT)
    function handleClick(index) {
        // Dừng click nếu đã có người thắng HOẶC ô đã được click
        if (winner || currentBoard[index]) {
            return;
        }

        // Tạo một bản sao của mảng board - đảm bảo immutability)
        const newBoard = currentBoard.slice();
        
        // Cập nhật giá trị cho ô được click
        newBoard[index] = isXNext ? 'X' : 'O';
        
        // --- CẬP NHẬT QUAN TRỌNG ---
        // Không 'setBoard' hay 'setIsXNext' ở đây nữa
        // Ta gọi 'handlePlay' để cập nhật lịch sử
        handlePlay(newBoard, index);
        
        // --- XÓA BỎ ---
        // Đã xóa bỏ 'calculateWinner' và 'alert' khỏi đây (Fix Yêu cầu #1)
    }

    // --- HÀM MỚI: Nhảy về lịch sử (Time travel) ---
    function jumpTo(nextMove) {
        setCurrentMove(nextMove);
    }

    // --- HÀM MỚI: Đảo ngược sắp xếp (Yêu cầu #3) ---
    function handleSortToggle() {
        setIsSortAscending(!isSortAscending);
    }

    // --- LOGIC MỚI: Render danh sách lịch sử ---
    let moves = history.map((step, move) => {
        const location = step.location; // {row, col}
        let description;
        
        if (move === currentMove) {
            // Yêu cầu #1: Hiển thị text thay vì button
            return (
                <li key={move}>
                    <b>Bạn đang ở nước đi #{move} </b>
                </li>
            );
        }

        if (move > 0) {
            // Yêu cầu #5: Hiển thị (row, col)
            description = `Đi đến nước đi #${move} (${location.row}, ${location.col})`;
        } else {
            description = 'Đi về lúc bắt đầu';  
        }

        return (
            <li key={move}>
                <button onClick={() => jumpTo(move)}>{description}</button>
            </li>
        );
    });

    // Yêu cầu #3: Áp dụng sắp xếp
    if (!isSortAscending) {
        moves.reverse();
    }

    // 4. Render
    // (Phần JSX này sẽ bao gồm cả Board và GameInfo)
    return (
        // Đây là 'div.game' trong ví dụ
        <div className={GameBoardStyle["game-container"]}>
            
            {/* PHẦN 1: BÀN CỜ (Board) */}
            {/* Đây là component Board của bạn */}
            <div>
                {/* Hiển thị status (thay thế cho alert) */}
                <h2 className={GameBoardStyle["status"]}>{status}</h2>

                {/* Dùng 2 vòng lặp để render board (Yêu cầu #2) */}
                {/* Cách này chuẩn hơn là .map() 1 lần */}
                <div 
                    className={GameBoardStyle["game-board"]}
                    style={{ '--grid-size': sizeCheck }}
                >
                    {/* Dùng .map() thay cho 2 vòng lặp 'for' */}
                    {/* Cách của bạn đang làm (map) đã là tốt nhất cho CSS Grid rồi! */}
                    {/* Chúng ta sẽ giữ nguyên cách .map() của bạn */}
                    {currentBoard.map((value, index) => {
                        
                        // Yêu cầu #4: Kiểm tra highlight
                        const isWinning = winningLine && winningLine.includes(index);

                        return (
                            <ObjectButton
                                key={index}
                                object={value || ''}
                                onClick={() => handleClick(index)}
                                // Truyền prop 'isWinning' xuống ObjectButton
                                isWinning={isWinning} 
                            />
                        );
                    })}
                </div>
            </div>

            {/* PHẦN 2: THÔNG TIN TRẬN ĐẤU (Game Info) */}
            {/* Đây là phần nên được tách ra component GameInfo */}
            <div className={GameBoardStyle["game-info"]}>
                <div>
                    <button onClick={handleSortToggle}>
                        Sắp xếp: {isSortAscending ? 'Tăng dần' : 'Giảm dần'}
                    </button>
                </div>
                <ol>{moves}</ol>
            </div>
        </div>
    );
}

// -----------------------------------------------------------------
// TỔ CHỨC FILE TỐT HƠN (Đề xuất)
// -----------------------------------------------------------------
// Khi bạn sẵn sàng:
// 1. Toàn bộ file này nên được đổi tên thành 'Game.jsx'.
// 2. Phần "PHẦN 1: BÀN CỜ" (div, h2, div.game-board) nên được tách ra thành
//    component 'GameBoard.jsx' mới. Nó sẽ nhận prop:
//    <GameBoard 
//        size={sizeCheck}
//        board={currentBoard} 
//        onSquareClick={handleClick}
//        winningLine={winningLine}
//    />
// 3. Phần "PHẦN 2: THÔNG TIN TRẬN ĐẤU" nên được tách ra thành
//    component 'GameInfo.jsx'. Nó sẽ nhận prop:
//    <GameInfo 
//        history={history}
//        currentMove={currentMove}
//        onJumpTo={jumpTo}
//        isSortAscending={isSortAscending}
//        onSortToggle={handleSortToggle}
//    />
// 4. 'ObjectButton.jsx' và 'GameLogic.js' giữ nguyên.