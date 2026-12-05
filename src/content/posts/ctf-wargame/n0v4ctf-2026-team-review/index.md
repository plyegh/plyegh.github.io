---
title: "나이프 3기 연합팀 48초 차이로 N0v4CTF 2026 1위 달성"
date: 2026-11-29T11:00:00+09:00
tags: [CTF, N0v4CTF, KnightsFrontier, Writeup, Reversing, OSINT]
description: "269팀 중 6팀이 5031점 동점 사이에서 순위는 마지막 풀이 시각으로 갈렸다. 나이츠 프론티어 3기 15명이 48초 차이로 1위를 한 과정과 협업 방식에 대한 후기글이다."
cover: ./cover-certificate.webp
---

![2위와의 차이 48초. 마지막 문제를 푼 시각으로 순위 결정](./hero-48s.webp)

269팀이 N0v4CTF에서 24시간 동안 겨뤘는데, 마지막에는 1위부터 6위까지 점수가 똑같았다. 5031점, 48문제. 순위는 "마지막 문제를 언제 풀었나"로 갈렸고, 우리와 2위의 차이는 **48초**였다.

시작은 나이츠 프론티어 3기 미션이었다. "팀을 모아 온라인 CTF에 참여하라"는 미션을 깨기 위해 나이프 참가자 15명이 연합팀 CaffeineAddiction을 꾸렸다. 이 글은 그 팀이 48초를 어떻게 만들었는지에 대한 기록이다.

## 1. 48초는 어디서 나왔나

| 항목 | 내용 |
|---|---|
| 대회 | [N0v4CTF 2026](https://ctftime.org/event/3512) (NovaRun 주최, 온라인 Jeopardy) |
| 일정 | 2026-11-28 02:00 ~ 11-29 02:00 (KST, 24시간) |
| 분야 | Web, Pwn, Reversing, Crypto, Forensics, Misc, OSINT |
| 팀 | CaffeineAddiction (캡틴 Caffeine), 15명 |
| 결과 | **269팀 중 1위**, 5031점, 48 solves |

남은 한 문제는 rev였는데, 로직을 찾아도 검증할 서버가 없어서 어느 팀도 풀지 못했다. 그래서 상위 팀들의 실제 승부는 "48번째 문제를 누가 먼저 푸느냐"가 됐다.

![동점 팀들이 48번째 문제를 푼 시각: 1위 05:54:02, 2위 05:54:50(+48초), 3위 06:55:16(+1시간 1분), 4위 11:07:52(+5시간 14분)](./lastsolve-board.webp)
_스코어보드에 보이는 동점 팀들의 마지막 풀이 시각 (스코어보드 표기 그대로)_

- **격차**: 2위와는 48초, 3위와는 약 1시간
- **해석**: 인원만으로는 설명이 안 된다. 5명인 2위와 48초 차이였다. 차이를 만든 건 15명이 같은 문제에 몰리지 않고 흩어져서 동시에 푼 방식이었다(2장)

## 2. 15명이 한 팀처럼 움직인 방법

### 2-1. 모인 방식

나이츠 프론티어 3기끼리 디스코드 서버 「Knights Frontier N0v4CTF」를 만들어 팀을 꾸렸다. 외부 인원 없이 나이프 참가자만으로 모였고, 소속(학교·동아리)은 제각각이었다.

![CaffeineAddiction 팀 멤버 목록](./team-members.webp)
_대회 중 팀 페이지. 15명이고 화살표가 내 계정(plyegh)이다. 동적 점수제라 이때는 총점이 5151점이었다_

### 2-2. 백건님이 운영한 디스코드 봇

15명이 동시에 움직이면 가장 흔한 문제는 두 가지다. 같은 문제를 여러 명이 붙잡거나, 아무도 안 본 문제가 남는 것. 백건님이 서버에 붙인 봇이 이 둘을 막았다.

| 문제 | 봇이 한 일 |
|---|---|
| 누가 뭘 보는지 모름 | 카테고리별 비공개 채널(`pwn`, `forensic`, `warmup` …) 아래에 문제마다 스레드가 생긴다 |
| 남은 문제를 놓침 | 풀린 문제는 스레드 제목에 ✅가 붙어 남은 문제가 한눈에 보인다 |
| 정보가 흩어짐 | `-credentials`(계정), `-notes`(공유 메모), `-solves`(풀이 알림), `-bot-cmd`(봇 명령)로 채널 역할을 나눴다 |
| 혼자 막힘 | 대회 내내 음성 채널을 열어 두고, 막힌 문제는 화면 공유로 같이 봤다 |

![문제별 스레드](./discord-threads.webp)
_카테고리 채널 아래 문제별 스레드. 다 푼 문제는 ✅로 표시된다_

### 2-3. 막힌 문제는 handoff로 넘기기

팀 CTF에서 가장 비싼 실수는 한 사람이 막힌 문제를 혼자 붙잡고 시간을 다 쓰는 것이다. 그래서 막히면 "어디까지 했는지"를 남기고 넘겼다.

![L3W 문제의 중간 결과 공유와 handoff 문서](./discord-handoff.webp)
_L3W 문제 채널. 4분 동안 중간 결과 공유 → 막힌 지점 확인 → handoff 문서가 이어졌다_

| 시각 | 무엇을 했나 | 왜 중요한가 |
|---|---|---|
| 04:41 | 비밀 벡터를 구한 팀원이 풀이를 끝내기 전에 값을 바로 공유 | 다음 사람이 같은 계산을 반복하지 않는다 |
| 04:42 | 다른 소속의 팀원이 "저도 여기서 막힘요" | 두 사람이 같은 벽 앞에 있다는 게 1분 만에 드러난다 |
| 04:45 | `L3W handoff` 문서를 `Status`부터 정리해서 올림 | 누가 이어받아도 처음부터 다시 시작하지 않는다 |

결과만 올리는 게 아니라 "여기까지 했고, 여기서 막혔다"를 올리는 것. 15명이 서로 모르는 사이였는데도 이 방식 덕분에 문제가 한 사람에게 묶이지 않고 계속 앞으로 갔다.

### 2-4. 분야별로 나눠 풀기

문제마다 스레드가 있으니 각자 자신 있는 분야의 스레드로 흩어졌다. pwn 채널은 7문제가 모두 ✅였고, forensic도 같은 방식으로 하나씩 닫혀 갔다.

점수도 한 명에게 몰리지 않았다. 대회 종료 4시간 44분 전 팀 페이지 기준으로, 화면에 보이는 12명 중 11명이 점수를 냈고(안 보이는 3명 합계 1000점), 가장 많이 푼 팀원도 팀 점수의 36%였다. 한두 명이 끌고 간 게 아니라 여러 명이 동시에 나눠 푼 결과다.

이름을 남기고 싶은 팀원들도 있다. 가장 많은 점수를 낸 black_nut님과 함께 Dangel님, lienoe님도 점수를 많이 보탰다. 그리고 대회 24시간 중 3분의 2 가까이(약 16시간)를 디스코드 통화방에 붙어 문제를 잡은 팀원들이 있었다. 점수표에 다 드러나지 않는 이 시간이 마지막 48초까지 이어졌다.

나는 같은 날 OWASP Korea Day에서 KUCIS 부스를 운영해야 했다. 그래서 대회가 시작된 새벽 시간에 Reversing 1문제와 OSINT 2문제를 풀었다(4장).

## 3. 결과: 1위

![최종 스코어보드](./scoreboard-final.webp)
_최종 스코어보드. 동점일 때는 마지막 문제를 먼저 푼 팀이 위로 간다_

우리 팀은 스코어보드 기준 05:54:02에 48번째 문제를 풀었고, 2위 KudanilSec(05:54:50)을 48초 차이로 제치고 1위를 했다.

![우승 공지](./winner-announcement.webp)
_운영진의 Top 3 발표. 269팀 중 1위_

## 4. 라이트업: 내가 푼 문제 3개

| 문제 | 분야 | 플래그 |
|---|---|---|
| AFTERIMAGE | Reversing | `NVR{CR7_la_GOAT}` |
| Where is this place | OSINT | `NVR{Pasadena}` |
| Midnight Harbor | OSINT (GEOSINT) | `NVR{Lightroom_Coffee}` |

동적 점수제라 푼 팀이 많아질수록 배점이 줄어서, 대회가 끝났을 때는 세 문제 모두 100점이었다.

### 4-1. AFTERIMAGE (Reversing)

> [!TIP]
> **생각한 방식: 거꾸로 풀기 (분석적 사고)**
> 미로를 입구에서 헤매는 대신 출구에서 거꾸로 걸어오는 방법이다. 갈림길이 48번이라 정방향으로 다 따지면 2^48(약 281조) 갈래지만, 거꾸로 오면 갈림길마다 "앞뒤가 맞는 길"만 남기고 나머지는 바로 버릴 수 있다.

`afterimage`는 16바이트 티켓을 입력받아 `archive.rpl`에 저장된 48라운드 VM으로 돌린다. 각 라운드에서는 상태의 비트 하나가 암호화된 두 갈래(각 8개 명령) 중 하나를 고른다.

핵심은 모든 연산이 역연산 가능하다는 점이다. 그래서 봉인된 최종 상태에서 라운드를 거꾸로 돌리고, 선택 비트와 맞는 갈래만 남기면 된다. 그러면 출력 가능한 티켓이 딱 하나 나오고, 그게 플래그다.

#### 1) 체커 분석

- **입력**: `archive.rpl`(6684바이트, 파일 전체에 FNV-1a 봉인)과 stdin 한 줄. 한 줄은 출력 가능한 16글자이고 little-endian dword 4개로 해석된다.
- **아카이브 헤더**: magic `AIMG90\r\n`, rounds = 48 @0x0C, seed @0x10, record size = 136 @0x14, 16바이트 목표 상태 @0x18, 레코드 시작 @0x28.
- **라운드 준비**: 라운드 `r`마다 `xorshift32(seed ^ 0x9E3779B9*r)`로 Fisher-Yates 셔플을 해서 opcode 8개 순열과 레지스터 4개 순열을 만든다.
- **레코드 헤더**: `dst += rol(src, rot)`를 한 다음 선택 비트 `b = ((rol(dst,rot) ^ dst ^ imm) >> bit) & 1`을 구한다.
- **갈래 실행**: 갈래 `b`는 `(b ? 0x94D049BB : 0x369DEA0F) ^ seed ^ 0xD1B54A35*r`를 키로 잡은 xorshift32 키스트림으로 복호화한 뒤 명령 8개를 실행한다. 명령은 add-xor, xor-rol, rol, 홀수 곱셈, swap, add/xor 짝, bswap^imm, xor다. 모두 역연산이 가능하고, 어느 것도 `dst`를 쓰지 않는다.
- **라운드 마무리**: `dst -= rol(src, rot)`, 이어서 `pshufd 0x72`. 48라운드 뒤 상태가 @0x18의 16바이트와 같아야 통과한다.

#### 2) 거꾸로 돌리기

갈래가 `dst`를 건드리지 않는다는 게 열쇠다. 셔플과 마지막 뺄셈을 되돌리면, 선택 비트를 계산할 때 쓰인 `dst` 값을 정확히 알 수 있다.

그래서 두 갈래를 모두 시도해 8개 명령을 되돌리고, 비트를 다시 계산해서 맞지 않는 쪽은 버린다. 이렇게 하면 탐색 트리가 아주 작게 유지된다.

```python
#!/usr/bin/env python3
# afterimage — invert the 48-round branching replay VM backwards from the sealed target.
import struct, sys

M = 0xFFFFFFFF
D = open(sys.argv[1] if len(sys.argv) > 1 else "archive.rpl", "rb").read()
assert D[:8] == b"AIMG90\r\n" and len(D) == 6684
nrounds, seed, rec_sz = struct.unpack_from("<3I", D, 0x0C)        # 48, seed, 136
target = list(struct.unpack_from("<4I", D, 0x18))          # expected final state
RECS = 0x28                                                 # 48 records x 136 bytes

rol = lambda x, r: ((x << (r & 31)) | (x >> (32 - (r & 31)))) & M if r & 31 else x
ror = lambda x, r: rol(x, 32 - (r & 31))
def xs(x):                                                  # xorshift32
    x ^= (x << 13) & M; x ^= x >> 17; x ^= (x << 5) & M; return x
def fy(n, st):                                              # Fisher-Yates used by the binary
    a = list(range(n))
    for i in range(n - 1, 0, -1):
        st = xs(st); j = st % (i + 1); a[i], a[j] = a[j], a[i]
    return a, st

# ---- decode every round: header op + two encrypted 8-instruction branches ----
rounds = []
for r in range(1, nrounds + 1):
    rec = D[RECS + rec_sz * (r - 1): RECS + rec_sz * r]
    st = (seed ^ (0x9E3779B9 * r)) & M
    opperm, st = fy(8, st); regperm, st = fy(4, st)
    dst, src = regperm[rec[0]], regperm[rec[3] & 3]
    bit, rot = rec[1], rec[2]
    imm, = struct.unpack_from("<I", rec, 4)
    branches = []
    for b in (0, 1):
        k = ((0x94D049BB if b else 0x369DEA0F) ^ seed ^ (0xD1B54A35 * r)) & M
        dec = bytearray()
        for i in range(64):
            k = xs(k); dec.append((k & 0xFF) ^ rec[8 + 64 * b + i])
        branches.append([(opperm[dec[i]], regperm[dec[i+1]], regperm[dec[i+2]], dec[i+3],
                          struct.unpack_from("<I", dec, i + 4)[0]) for i in range(0, 64, 8)])
    rounds.append((dst, src, bit, rot, imm, branches))

def undo(v, ins):                                           # inverse of each VM opcode
    for o, d, s, rt, im in reversed(ins):
        if   o == 0: v[d] = (v[d] - (v[s] ^ im)) & M
        elif o == 1: v[d] ^= rol((v[s] + im) & M, rt)
        elif o == 2: v[d] = ror(v[d], rt)
        elif o == 3: v[d] = (v[d] * pow(im | 1, -1, 1 << 32)) & M
        elif o == 4: v[d], v[s] = v[s], v[d]
        elif o == 5: v[s] ^= rol(v[d], rt % 31 + 1); v[d] = (v[d] - (im ^ rol(v[s], rt))) & M
        elif o == 6: v[d] = int.from_bytes((v[d] ^ im).to_bytes(4, "little"), "big")
        elif o == 7: v[d] ^= im

# ---- backward DFS: guess branch, undo, keep only if the selector bit agrees ----
def back(r, v):
    if r < 0:
        t = b"".join(x.to_bytes(4, "little") for x in v)
        if all(33 <= c <= 126 for c in t): print(t.decode())
        return
    dst, src, bit, rot, imm, br = rounds[r]
    for b in (0, 1):
        u = [v[1], v[3], v[0], v[2]]                        # undo pshufd 0x72
        u[dst] = (u[dst] + rol(u[src], rot)) & M            # undo post-branch subtract
        undo(u, br[b])                                      # branch never touches dst
        if ((rol(u[dst], rot) ^ u[dst] ^ imm) >> bit) & 1 != b:
            continue                                        # path inconsistent
        u[dst] = (u[dst] - rol(u[src], rot)) & M            # undo header add
        back(r - 1, u)

back(nrounds - 1, target)
```

```text
$ python3 solve.py archive.rpl
NVR{CR7_la_GOAT}

$ printf 'NVR{CR7_la_GOAT}\n' | ./afterimage archive.rpl
AFTERIMAGE / replay authority 90
One ticket, one line. End input to replay.
Replay authenticated.
```

한 글자만 바꿔도(`...GOAU}`) `Replay rejected.`가 나온다.

**FLAG**: `NVR{CR7_la_GOAT}`

### 4-2. Where is this place (OSINT)

> [!TIP]
> **생각한 방식: 단서를 이어 붙이기 (맥락적 사고)**
> 사진 한 장 → 장면(어떤 경기?) → 장소(어느 경기장?) → 도시(같은 이름 중 어디?) 순서로 범위를 좁혔다. 한 단계마다 근거를 하나씩 붙였다.

유명한 축구 장면 사진 한 장과 힌트 "From the state where Hollywood located"가 주어진다. 경기를 알아내면 경기장이 나오고, 힌트는 같은 이름의 두 도시 중 정답을 고르는 데 쓰인다.

#### 1) 숨겨진 데이터 확인

`chall.png`는 사실 WebP(VP8, 2560x1440)다. EXIF나 XMP 메타데이터가 없고, RIFF 길이가 파일 크기와 같아서 뒤에 붙은 데이터도 없다. 이미지 내용만 보고 풀어야 한다.

```bash
file chall.png       # RIFF ... Web/P image, VP8, 2560x1440
exiftool chall.png   # VP8 크기 정보뿐, GPS·코멘트 없음
python3 -I -c "import struct;d=open('chall.png','rb').read();print(len(d), struct.unpack('<I',d[4:8])[0]+8)"
# 1010594 1010594  -> 뒤에 붙은 데이터 없음
```

#### 2) 장면 식별

- 파란 유니폼의 이탈리아 10번 선수가 찬 페널티킥이 크로스바 위로 넘어가고, 브라질 골키퍼는 반대쪽으로 몸을 날린 장면이다.
- 광고판(Energizer, Opel, Snickers, JVC, Canon, Philips, MasterCard 등)과 거대한 볼(bowl)형 경기장을 보면 1994 미국 월드컵이다.
- 정리하면 1994 월드컵 결승(브라질 0–0 이탈리아, 승부차기 3–2)에서 로베르토 바조가 실축한 장면이고, 경기장은 로즈볼(Rose Bowl)이다.

#### 3) 힌트로 확정

로즈볼은 패서디나(Pasadena)에 있다. 그런데 텍사스에도 패서디나가 있어서, "할리우드가 있는 주(= 캘리포니아)"라는 힌트로 둘을 구분한다.

![로즈볼 위성 지도](./rose-bowl-satellite.webp)
_캘리포니아주 패서디나의 로즈볼 스타디움 (Google 지도 위성 뷰)_

**FLAG**: `NVR{Pasadena}`

### 4-3. Midnight Harbor (OSINT / GEOSINT)

> [!TIP]
> **생각한 방식: 나라 → 도시 → 후보 → 소거 (맥락적 사고 + 소거법)**
> 건축 양식으로 나라를 정하고, 지형으로 도시를 정한 뒤, 카페 후보 4곳을 같은 기준(시야 방향, 앞의 사원 지붕)으로 비교해 하나만 남겼다. 검색 결과가 그럴듯해도 지형과 안 맞으면 버렸다.

언덕 위에서 정박한 배들로 가득한 항구를 내려다본 야경 사진 한 장(`trip.jpg`)이 주어진다. 이 사진을 찍은 카페 이름을 맞히는 문제이고, 플래그 형식은 `NVR{Cafe_Name}`이다.

#### 1) 숨겨진 데이터 확인 후 국가 좁히기

- EXIF에 GPS나 위치 필드가 없고, iPhone ICC 프로파일(Display P3)만 있다.
- 파일이 JPEG 끝 마커(`FFD9`)에서 정확히 끝나서 덧붙은 데이터도 없다. `binwalk`, `strings`로도 나오는 게 없다.

```bash
exiftool trip.jpg | grep -i -E 'gps|location'      # (없음)
python3 -c "d=open('trip.jpg','rb').read();print(len(d), d.rfind(b'\xff\xd9'))"   # 1062250 1062248
```

- 사진 속 단서는 연꽃 봉오리 장식과 용 모양으로 말린 처마의 사원 지붕, 둥근 창이 있는 박공 건물 지붕 위의 태양열 온수기, 스테인리스 옥상 물탱크다. 모두 베트남을 가리킨다.
- 이미지 전체로 Google Lens를 돌리면 통영·여수 같은 한국 항구가 주로 나온다. 하지만 비슷한 사진일 뿐이고, 배가 가득한 넓은 만과는 맞지 않는다.

#### 2) 도시 특정: 붕따우(Vũng Tàu), 꺼우다(Cầu Đá)

- 베트남어 텍스트 힌트를 넣고 Lens를 다시 돌리니 붕따우 하이당(Hải Đăng) 길의 카페들만 나왔다. 이 카페들의 낮 사진도 같은 구도였다. 배가 정박한 만이 있고, 오른쪽에 집들이 들어선 누이런(Núi Lớn) 산이 보인다.
- 꺼우다를 위성 지도로 보면 주차 부두 옆에 흰색 아치형 지붕 건물(해산물 식당, 페리 매표소)이 있다. 사진 왼쪽의 불 켜진 흰 천막, 흰 건물 옆의 둥근 흰색 지붕과 일치한다.
- 하롱(Hạ Long) 거리 스트리트뷰에서 북서쪽을 보면, 배가 가득한 바이쯔억(Bãi Trước) 너머로 누이런이 보인다. 사진의 먼 해안선과 같다.

![꺼우다 일대 위성 지도](./midnight-harbor-satellite.webp)
_꺼우다 부두(좌상단)와 하이당 언덕 일대 (Google 지도 위성 뷰)_

#### 3) 촬영 지점(카페) 특정

카메라는 부두보다 높은 곳에서 북북서를 보고 있어야 하고, 바로 앞 아래쪽에 베트남식 사원 지붕이 있어야 한다.

| 후보 | 꺼우다와의 거리 | 판단 |
|---|---|---|
| **Lightroom Coffee** (2/23 Hải Đăng) | 남남동 약 300m | ✅ 시야선 아래 사원 지붕, Chùa Từ Quang 40m, 카페 석양 사진도 같은 북서 방향, 22~23시까지 영업 |
| The View (12 Hải Đăng) | 동쪽 약 270m | ❌ 등대 모양 탑이 앞을 가리는데 사진에는 없음 |
| Hải Đăng Cafe (24 Hải Đăng) | 약 500m | ❌ 너무 높고 멀다. 고층 건물이 보임 |
| Mountain Coffee (01 Hải Đăng) | 북동쪽 근접 | ❌ 야경이 바이쯔억 고층 건물 쪽을 향함 |

![Lightroom Coffee 위치](./midnight-harbor-map.webp)
_Lightroom Coffee 위치. 하롱 해안도로와 꺼우다 부두를 내려다보는 언덕 중턱이다 (Google 지도)_

**FLAG**: `NVR{Lightroom_Coffee}`

## 5. 회고

![대회 종료 직후](./discord-gg.webp)
_대회 종료 직후 디스코드. 소속 태그가 다른 팀원들이 서로 수고 인사를 나눴다_

| | 내용 |
|---|---|
| 잘된 점 | 문제별 스레드와 ✅ 표시로 15명이 겹치지 않고 흩어져, 동점 팀들보다 먼저 48문제를 닫았다 |
| 잘된 점 | 초반에 몰아서 푼 속도가 그대로 동점 타이브레이커가 됐다 |
| 아쉬운 점 | OWASP Korea Day 일정과 겹쳐 새벽에 세 문제만 풀었고, Wave 2에는 참여하지 못했다 |

## 6. 소감

이번 1위는 누가 제일 잘 풀었는지보다 15명이 문제를 잘 나눠 잡고 handoff를 하는 식으로 움직여서 만든 결과였다. 나이프 3기에서 미션을 수행하기 위해 만났지만 대학교 및 동아리가 다 다른 사람들이 온라인으로 처음 모여도, 역할이 보이는 구조만 있으면 한 팀처럼 움직일 수 있다는 걸 확인했다.

OWASP Korea Day와 날짜가 겹쳐 세 문제만 건드린 건 아쉽다. 그래도 그 세 문제가 48문제 중 일부로 들어갔고, 그 48문제가 48초를 만들었다. 봇으로 협업 환경을 만들어 주신 백건님과 24시간 함께 달린 팀원분들께 감사드린다.

---
