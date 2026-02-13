# 경기 MATCH - Portfolio Website

축구 경기장 컨셉의 반응형 포트폴리오 웹사이트입니다.

## 📁 파일 구조

```
portfolio/
├── index.html          # 메인 HTML 파일
├── css/
│   └── style.css      # 스타일시트
├── js/
│   └── script.js      # JavaScript 파일
├── assets/            # 이미지/비디오 폴더 (직접 생성)
│   ├── images/        # 프로필 이미지, 프로젝트 이미지 등
│   └── videos/        # 하이라이트 비디오
└── README.md          # 이 파일
```

## 🎨 주요 특징

- ⚽ 축구 경기장 테마 디자인
- 🌓 라이트/다크 모드 (Day Match / Night Match)
- 📱 완벽한 반응형 레이아웃 (데스크탑, 태블릿, 모바일)
- 💫 부드러운 애니메이션 효과
- 🏆 전광판 스타일 타이포그래피
- 🎯 프로젝트 필터링 기능
- ✨ 네온 그로우 효과

## 🚀 시작하기

1. **VS Code에서 폴더 열기**
   - VS Code 실행
   - File > Open Folder... 선택
   - portfolio 폴더 선택

2. **Live Server로 실행** (권장)
   - VS Code 확장 프로그램 "Live Server" 설치
   - index.html 파일 우클릭 > "Open with Live Server"

3. **또는 브라우저에서 직접 열기**
   - index.html 파일을 더블클릭하여 브라우저에서 열기

## ✏️ 커스터마이징 가이드

### 1. 기본 정보 수정

**index.html 파일에서:**

- **이름**: `경기 MATCH` 부분을 본인 이름으로 변경
- **타이틀**: `WEB DESIGNER & DEVELOPER` 부분 수정
- **통계 숫자**: `hero-stats` 섹션의 숫자들 변경

### 2. 프로젝트 내용 수정

**Work 섹션 (index.html, 약 70번째 줄부터):**

각 `work-item`의 내용을 수정하세요:

```html
<div class="work-item" data-category="main">
    <div class="work-image">
        <div class="work-placeholder">메인 프로젝트</div>
        <!-- 실제 이미지 사용시: -->
        <!-- <img src="assets/images/project1.jpg" alt="프로젝트명"> -->
    </div>
    <div class="work-info">
        <div class="work-category">MAIN PROJECT</div>
        <h3 class="work-title">프로젝트 제목</h3>
        <p class="work-description">프로젝트 설명</p>
        <div class="work-tags">
            <span class="tag">기술1</span>
            <span class="tag">기술2</span>
        </div>
    </div>
</div>
```

### 3. 이미지 추가

1. **assets/images** 폴더 생성
2. 프로젝트 이미지 추가
3. HTML에서 placeholder를 이미지로 교체:

```html
<!-- Before -->
<div class="work-placeholder">메인 프로젝트</div>

<!-- After -->
<img src="assets/images/project1.jpg" alt="프로젝트명" style="width: 100%; height: 100%; object-fit: cover;">
```

### 4. 프로필 사진 추가

**About 섹션:**

```html
<!-- Before -->
<div class="image-placeholder">YOUR PHOTO</div>

<!-- After -->
<img src="assets/images/profile.jpg" alt="Profile" style="width: 100%; height: 100%; object-fit: cover; border-radius: 15px;">
```

### 5. 하이라이트 영상 추가

**Highlights 섹션에서 video-placeholder를 제거하고:**

**YouTube 영상:**
```html
<iframe 
    src="https://www.youtube.com/embed/VIDEO_ID" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
    allowfullscreen>
</iframe>
```

**직접 업로드한 영상:**
```html
<video controls>
    <source src="assets/videos/highlight.mp4" type="video/mp4">
    Your browser does not support the video tag.
</video>
```

### 6. 연락처 정보 수정

**Contact 섹션:**

```html
<a href="mailto:your.email@example.com">your.email@example.com</a>
<a href="tel:+821012345678">+82 10-1234-5678</a>
```

본인의 이메일과 전화번호로 변경하세요.

### 7. About Me 텍스트 수정

**About 섹션의 텍스트를 본인 소개로 변경:**

```html
<p class="about-intro">
    안녕하세요, 웹 디자이너 & 개발자 <strong>경기</strong>입니다.
</p>
<p>
    여기에 본인 소개를 작성하세요...
</p>
```

### 8. 스킬 레벨 조정

**About 섹션의 스킬바 퍼센트 변경:**

```html
<div class="skill-progress" data-progress="95"></div>
```

`data-progress` 값을 0-100 사이로 조정하세요.

## 🎨 색상 변경

**css/style.css 파일의 :root 섹션에서:**

```css
:root {
    --field-green: #3a7d44;          /* 메인 그린 색상 */
    --scoreboard-text: #00ff88;      /* 네온 그린 색상 */
    /* ... 기타 색상 변수들 */
}
```

## 📱 반응형 브레이크포인트

- 데스크탑: 1024px 이상
- 태블릿: 768px - 1024px
- 모바일: 768px 이하
- 작은 모바일: 480px 이하

## 🌙 다크모드

- 상단 우측의 달 아이콘 클릭으로 토글
- 자동으로 로컬 스토리지에 저장됨
- 다크모드에서는 야간 경기장처럼 조명 효과 강화

## 📝 폰트

- **Orbitron**: 전광판 스타일 (헤더, 제목)
- **Rajdhani**: 본문 텍스트

Google Fonts에서 자동 로드됩니다.

## 🔧 추가 커스터마이징

### CSS 변수 활용

주요 스타일은 CSS 변수로 관리되어 쉽게 수정할 수 있습니다:

```css
--section-padding: 100px;        /* 섹션 간격 */
--container-padding: 60px;       /* 컨테이너 패딩 */
```

### 애니메이션 속도 조정

**css/style.css에서 transition 값 변경:**

```css
transition: all 0.3s ease;  /* 0.3s를 원하는 속도로 변경 */
```

## ⚠️ 주의사항

1. **이미지 최적화**: 웹용으로 이미지를 압축하여 사용하세요 (권장: JPG/PNG, 1MB 이하)
2. **영상 용량**: 큰 영상 파일은 YouTube에 업로드 후 임베드하는 것을 권장합니다
3. **브라우저 호환성**: 최신 Chrome, Firefox, Safari, Edge에서 테스트되었습니다

## 📤 배포하기

### GitHub Pages
1. GitHub 저장소 생성
2. 파일 업로드
3. Settings > Pages에서 배포

### Netlify/Vercel
1. 계정 생성
2. 폴더 드래그 앤 드롭
3. 자동 배포

## 💡 팁

- **VS Code 확장 프로그램 추천**:
  - Live Server (실시간 미리보기)
  - Prettier (코드 포맷팅)
  - Auto Rename Tag (HTML 태그 자동 수정)

- **크롬 개발자 도구 활용**:
  - F12 또는 우클릭 > 검사
  - 반응형 모드: Ctrl + Shift + M (Windows) / Cmd + Shift + M (Mac)

## 📞 문제 해결

**이미지가 안 보여요**
- 파일 경로 확인 (대소문자 구분)
- 이미지 파일 형식 확인 (jpg, png, gif, webp)

**다크모드가 작동 안 해요**
- 브라우저 콘솔(F12) 확인
- JavaScript 오류 확인

**모바일에서 레이아웃이 깨져요**
- 브라우저 캐시 삭제
- 반응형 모드로 테스트

## 🎯 체크리스트

배포 전 확인사항:

- [ ] 모든 텍스트를 본인 정보로 변경
- [ ] 프로젝트 이미지 추가
- [ ] 프로필 사진 추가
- [ ] 연락처 정보 업데이트
- [ ] 모든 링크 작동 확인
- [ ] 데스크탑/태블릿/모바일 테스트
- [ ] 라이트/다크 모드 확인
- [ ] 브라우저 호환성 테스트

---

**EVERYDAY IS A NEW DAY** 🏆

즐거운 코딩 되세요!
