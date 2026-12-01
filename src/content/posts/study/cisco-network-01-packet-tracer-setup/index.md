---
title: "Cisco 네트워크 공부 1탄: Packet Tracer 설치와 실습 환경 점검"
date: 2026-12-01T22:00:00+09:00
tags: [Network, Cisco, Packet Tracer, NetAcad]
description: "NetAcad에서 Packet Tracer 9.0.1을 받아 Mac에 설치하고, 인터페이스를 훑어본 뒤 PC끼리 SSH 접속을 시도해 봤다"
series: "Cisco 네트워크 마스터"
---

## 들어가며

책으로 들어가기 전에 실습 환경부터 갖췄다. Cisco Networking Academy(NetAcad)의 "Getting Started with Cisco Packet Tracer" 강좌를 따라가면서 Packet Tracer를 설치하고, 화면 구성을 한 번 훑어봤다.

## 1. 설치

Packet Tracer는 NetAcad에 로그인해야 받을 수 있다. 로그인한 뒤 [Lab Downloads 페이지](https://www.netacad.com/resources/lab-downloads?courseLang=en-US)에서 운영체제에 맞는 설치 파일을 받았다.

| 항목 | 내용 |
|---|---|
| 버전 | Cisco Packet Tracer 9.0.1 |
| 환경 | macOS |
| 받은 곳 | NetAcad Resources › Lab Downloads |

![Mac에 설치한 Packet Tracer 9.0.1](./01-packet-tracer-mac.webp)
_그림 1. Mac에 설치한 Packet Tracer 9.0.1 첫 화면_

> [!WARNING]
> NetAcad 로그인 없이 바로 받게 해 주는 사이트의 설치 파일은 쓰지 않는다. 공식 경로가 아니면 파일이 바뀌었는지 확인할 방법이 없다.

## 2. Getting Started with Cisco Packet Tracer

NetAcad의 무료 입문 강좌다. Module 1에서 설치와 개요를, 이후 모듈에서 인터페이스와 간단한 네트워크 구성을 다룬다.

![NetAcad 강좌 학습 화면](./02-netacad-course.webp)
_그림 2. Getting Started with Cisco Packet Tracer 강좌_

## 3. 인터페이스 훑어보기

처음 열었을 때 눈에 띈 부분만 정리했다.

| 위치 | 이름 | 하는 일 |
|---|---|---|
| 왼쪽 위 | Logical / Physical | 논리 토폴로지 화면과 물리 배치(건물, 랙) 화면 전환 |
| 오른쪽 아래 | Realtime / Simulation | 실제 시간으로 동작시키거나, 패킷을 한 단계씩 따라가며 보기 |
| 왼쪽 아래 | 장비 선택 상자 | 라우터, 스위치, 허브, 무선, 엔드 장비, 케이블을 골라 작업 공간으로 끌어다 놓기 |
| 아래 가운데 | 장비 모델 목록 | 고른 종류의 실제 모델(라우터는 4331, 1941, 2911 등) |
| 오른쪽 아래 | Scenario / PDU 목록 | 보낸 패킷(PDU)의 출발지, 목적지, 결과를 기록 |

> [!TIP]
> 앞으로 가장 많이 쓸 기능은 Simulation 모드다. 패킷이 장비를 하나씩 지날 때마다 계층별 헤더를 열어 볼 수 있어서, 책 내용을 눈으로 확인하기 좋다.

## 4. 해 보기: PC끼리 SSH 접속 시도

인터페이스를 익힐 겸 PC 두 대를 놓고 바로 SSH 접속을 해 봤다.

1. 엔드 장비에서 PC-PT 두 대(PC0, PC1)를 배치
2. 케이블 목록에서 Copper Straight-Through로 두 PC를 연결
3. PC0 › Desktop › SSH Client로 PC1에 접속 시도
4. Simulation 모드로 바꿔 패킷 흐름 확인

결과는 실패였다. Simulation 화면에서 PC0 쪽 PDU에 빨간 X 표시가 떴다.

![PC 간 SSH 시도 실패](./03-pc-ssh-fail.webp)
_그림 3. PC0에서 PC1로 SSH를 시도했다가 실패한 장면_

실패할 만한 이유를 정리해 보면 세 가지다.

| 원인 후보 | 설명 |
|---|---|
| 케이블 | PC와 PC처럼 같은 종류의 장비를 직접 이으려면 원래 크로스오버 케이블을 쓴다. 스트레이트 케이블은 PC와 스위치처럼 다른 종류의 장비를 이을 때 쓴다 |
| IP 설정 | 두 PC에 IP 주소를 주지 않았다면 애초에 통신할 주소가 없다 |
| SSH 서버 | SSH는 접속을 받아 줄 서버가 상대편에 있어야 한다. Packet Tracer의 PC에는 SSH 클라이언트만 있고, SSH 접속은 SSH를 설정한 라우터나 스위치에 하는 게 일반적이다 |

> [!NOTE]
> 케이블 종류, IP 설정, SSH 서버 설정은 뒤에서 PART 02(케이블)와 PART 07(라우터 접속)을 공부하면서 하나씩 고쳐 보고 다시 시도할 예정이다.

## 정리

- NetAcad Lab Downloads에서 Packet Tracer 9.0.1을 받아 Mac에 설치했다
- Getting Started 강좌로 설치와 기본 화면 구성을 확인했다
- PC끼리 SSH를 시도해 실패하는 장면을 Simulation 모드로 확인했다
- 다음 글부터 후니 책 PART 01을 시작한다

## 참고 자료

1. [Cisco Networking Academy: Lab Downloads](https://www.netacad.com/resources/lab-downloads?courseLang=en-US)
2. [Getting Started with Cisco Packet Tracer](https://www.netacad.com/courses/packet-tracer)
