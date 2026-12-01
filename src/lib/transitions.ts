/**
 * 화면 전환 방향 (React ViewTransition 의 transition type).
 * 루트 레이아웃의 <ViewTransition> 이 이 타입을 보고 globals.css 의 슬라이드 애니메이션을 고른다.
 *  - NAV_FORWARD : 한 단계 들어가기 (목록 → 채팅방, 채팅방 → 문서)
 *  - NAV_BACK    : 한 단계 나오기
 * 타입이 없는 이동(하단 탭 전환, 브라우저 뒤로가기, router.refresh)은 애니메이션 없이 바로 바뀐다.
 */
export const NAV_FORWARD = ["nav-forward"];
export const NAV_BACK = ["nav-back"];
