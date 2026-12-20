import { useRef } from "react";

const MIN_DISTANCE = 50; // 이만큼 옆으로 움직여야 넘긴 것으로 본다

// 좌우로 넘기기. 돌려준 값을 넘길 영역에 펼쳐 넣는다: <Area {...swipeHandlers} />
// 그 영역에는 touch-action: pan-y가 있어야 한다 (없으면 브라우저가 터치를 가져간다)
export default function useSwipe({ onSwipeLeft, onSwipeRight }) {
  const startRef = useRef(null);
  const hasSwipedRef = useRef(false);

  const onPointerDown = (e) => {
    if (!e.isPrimary) return;
    startRef.current = { x: e.clientX, y: e.clientY };
    hasSwipedRef.current = false;
  };

  const onPointerUp = (e) => {
    const start = startRef.current;
    startRef.current = null;
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) <= Math.abs(dy)) return;

    hasSwipedRef.current = true;
    if (dx < 0) onSwipeLeft();
    else onSwipeRight();
  };

  const onPointerCancel = () => {
    startRef.current = null;
  };

  // 링크 위에서 넘겼을 때 링크가 눌리지 않게 한다
  const onClickCapture = (e) => {
    if (!hasSwipedRef.current) return;
    hasSwipedRef.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  // 마우스로 넘길 때 링크나 사진이 끌려 나오지 않게 한다
  const onDragStart = (e) => e.preventDefault();

  return {
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    onClickCapture,
    onDragStart,
  };
}
