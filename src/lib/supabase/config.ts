/**
 * Supabase 접속 정보.
 * URL 과 anon 키는 원래 브라우저 번들에 그대로 포함되는 "공개용" 값이라 코드에 넣어도 된다.
 * (데이터 보호는 DB RLS + Storage 정책이 담당)
 * 환경 변수가 있으면 그 값을 우선 사용한다.
 *
 * ⚠️ service_role 키는 절대 여기에 넣지 말 것 (이 앱은 service_role 키를 사용하지 않는다)
 */
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://YOUR-PROJECT.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "YOUR-ANON-KEY";
