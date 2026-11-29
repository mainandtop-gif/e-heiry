# e편한세상 헤이리 — 분양 랜딩 페이지

모바일 우선 원페이지 랜딩. 원본 자료: `e편한세상 헤이리 교육자료.pdf` (2026.03, 직원교육자료)에서 페이지·사진을 잘라 사용.

## 구성

```
index.html          레이아웃 · 스타일 · 렌더링 스크립트 (건드릴 일 거의 없음)
config.js           ★ 내용은 전부 여기서 수정 (문구/이미지/표/탭)
api/contact.js      방문예약 메일 발송 (Vercel 서버리스 + nodemailer)
assets/images/      교육자료 PDF에서 추출한 이미지
vercel.json         정적 파일 + 서버리스 함수 라우팅
```

## 메뉴 구성

| 메뉴 | 앵커 | 내용 (PDF 쪽) |
|---|---|---|
| 사업개요 | `#overview` | 사업개요 표 + 사업개요/분양면적표 (p16) |
| 입지환경 | `#location` | 광역입지·세부입지·생활편의 (p17~19) + 카드 5개 |
| 프리미엄 | `#premium` | Selling Point 7 (p38) + 카드 7개 + 탭 6개 (p39~43, 46, 51, 52) |
| 개발호재 | `#development` | 탭: 광역도로망 · GTX-A · LG디스플레이 · 일자리 클러스터 (p10~14) |
| 단지안내 | `#complex` | 탭: 배치도 · 동간거리 · 타입별 배치 · 커뮤니티 · 어린이집/경로당 (p21~24, 27) |
| 조경 | `#landscape` | 단지 전경·조경 사진 8장 (p20 · p25 · p26 원본 사진) |
| C2 HOUSE | `#special` | C2 HOUSE (p28) |
| 세대안내 | `#units` | 탭: 84㎡ A / B Type + 면적표 (p29, p30) |
| (브랜드) | `#brand` | 브랜드 히스토리 (p3, p4) — 메뉴에는 없고 페이지 하단에만 |
| 방문예약 | `#register` | 방문예약 폼 (상단에도 같은 폼 복제) |

- 대표번호: **1666-6459** (`config.js`의 `callPhone` 한 곳만 바꾸면 하단 바·메뉴·푸터가 따라 바뀜. 단 `noticeText`·`overviewTable` 안에 직접 적힌 번호는 같이 고칠 것)
- 색상: e편한세상 네이비 `#0F1C2B` + 오렌지 `#F26522` (`index.html` 상단 `:root`)
- PDF에 있었지만 넣지 않은 쪽: 시장환경(p5~8), 옵션가격표(p31~32), 상품비교·단지세대 비교(p34~36), 전세가/분양가 비교(p44, 45, 48), 대출(p49), 수요(p50), 마케팅 전략(p53)

### ⚠️ 이미지를 새로 추가할 때

`index.html`의 `IMG_SIZE` 표에 **원본 가로·세로 픽셀을 반드시 함께 등록**하세요.
빠뜨리면 `loading="lazy"` 이미지가 로드 전 높이 0으로 접혀 메뉴 클릭 시 엉뚱한 위치로 스크롤됩니다.

## 로컬 실행

```bash
npx -y serve -l 5062 .
```

## 배포 (GitHub + Vercel)

1. 이 폴더를 GitHub 저장소로 push
2. Vercel에서 저장소 Import
3. **Settings > Environment Variables**

| 변수 | 설명 |
|---|---|
| `EMAIL_USER` | 발송용 Gmail 주소 |
| `EMAIL_PASS` | Gmail **앱 비밀번호** 16자리 |
| `RECEIVER_EMAILS` | 수신 이메일. 콤마로 여러 개 |
| `SITE_NAME` | `e편한세상 헤이리` |

4. 배포 후 실제 도메인을 `config.js`의 `seo.canonical`에 입력
