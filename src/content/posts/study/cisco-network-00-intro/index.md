---
title: "Cisco 네트워크 공부 0탄: 무엇으로, 어떻게 공부할까"
date: 2026-12-01T21:00:00+09:00
tags: [Network, Cisco, Packet Tracer, CCNA]
description: "Cisco 네트워크 공부를 시작하기 전에 정리한 교재, 실습 도구, 공부 방식"
series: "Cisco 네트워크 마스터"
seriesOrder: 0
---

## 들어가며

네트워크를 제대로 공부해 보기로 했다. 목표는 단순히 용어를 외우는 게 아니라, 장비 사이에서 패킷이 실제로 어떻게 움직이는지 설명하고 직접 구성할 수 있는 수준이다.

범위는 일부러 좁혔다. 이번 연재는 Cisco 장비를 기준으로 네트워크만 판다. CS나 클라우드는 이게 끝난 뒤에 따로 다룰 생각이다.

이 글은 본격적인 공부 전에 무엇을 가지고, 어떤 방식으로 공부할지 정리한 0탄이다.

## 목표

- Cisco 장비 기반 네트워크를 원리부터 구현까지 설명할 수 있는 수준
- 1차 체크포인트는 CCNA(200-301) 범위
- 그 다음은 CCNP Enterprise(ENCOR) 수준의 심화 주제

> [!NOTE]
> CCNA는 2027년 2월에 개정 시험이 나올 예정이다. 개념 자체는 크게 달라지지 않지만, 응시할 때는 그 시점의 시험 범위를 다시 확인할 생각이다.

## 주교재

![후니의 쉽게 쓴 시스코 네트워킹](./01-huni-book.webp)
_그림 1. 주교재로 쓸 후니의 쉽게 쓴 시스코 네트워킹_

| 책 | 쓰는 이유 |
|---|---|
| 후니의 쉽게 쓴 시스코 네트워킹 Vol.1 | 케이블, TCP/IP, IP 주소, 스위치, 라우터까지 기초 흐름 |
| 후니의 쉽게 쓴 시스코 네트워킹 Vol.2 | 라우팅 프로토콜, 라우터 심화, 무선, IPv6 |

국내 Cisco 입문서로 오래 읽혀 온 책이고, 목차 흐름이 CCNA 범위와 거의 겹친다. 책 한 PART를 하나의 단위로 잡고 공부한다.

### 실습 교재

![패킷트레이서를 이용한 네트워크 입문](./03-packet-tracer-book.webp)
_그림 2. 실습 교재로 쓸 패킷트레이서를 이용한 네트워크 입문_

| 책 | 쓰는 이유 |
|---|---|
| 패킷트레이서를 이용한 네트워크 입문 (조태남·이성원, 인피니티북스) | Packet Tracer로 직접 구성해 보며 개념을 확인하는 실습용 |

후니 책으로 개념을 잡고, 이 책의 실습으로 Packet Tracer에서 직접 손으로 확인하는 식으로 같이 본다.

## 실습 도구

![Cisco Packet Tracer](./02-packet-tracer.webp)
_그림 3. 실습에 쓸 Cisco Packet Tracer_

| 도구 | 용도 |
|---|---|
| Cisco Packet Tracer | Cisco 공식 네트워크 시뮬레이터. 스위치·라우터를 배치하고 직접 설정해 본다 |
| Packet Tracer Simulation 모드 | 패킷이 장비를 지날 때 계층별 헤더가 어떻게 바뀌는지 한 단계씩 확인 |
| Wireshark | 실제 PC에서 오가는 패킷을 캡처해 책 내용과 비교 |

Packet Tracer는 Cisco Networking Academy(NetAcad)에 로그인해야 받을 수 있다. 공식 경로가 아닌 곳에서 받은 설치 파일은 쓰지 않는다.

> [!TIP]
> NetAcad의 "Getting Started with Cisco Packet Tracer" 강좌를 들으면 설치와 기본 조작을 한 번에 익힐 수 있다.

## 보조 자료

책에 없거나 오래된 내용은 아래 자료로 보강한다.

- NetAcad CCNA 과정 (ITN, SRWE, ENSA)
- Jeremy's IT Lab CCNA 강의 (YouTube)
- RFC, IEEE 표준 원문: 프로토콜의 원래 정의를 확인할 때

## 공부 방식

PART 하나를 아래 순서로 진행한다.

1. 책으로 해당 PART를 읽는다
2. 개념을 원리부터 다시 정리하고, 표준 문서로 확인한다
3. Packet Tracer로 직접 구성하고 동작을 확인한다
4. 스스로 질문에 답해 보고 틀린 부분을 다시 본다
5. 이 블로그에 정리해서 올린다

몇 PART마다 앞에서 배운 걸 전부 합친 종합 토폴로지도 처음부터 끝까지 구성해 볼 예정이다.

## 앞으로의 순서

책 목차를 기준으로 PART별로 연재한다.

| 권 | PART | 주제 |
|---|---|---|
| Vol.1 | 01 | 네트워크 세상에 들어서며 |
| | 02 | 네트워크와 케이블, 그리고 친구들 (LAN, 이더넷, MAC, OSI 7계층) |
| | 03 | TCP/IP와의 만남 (IP, 2진수) |
| | 04 | 네트워크 장비 (허브, 브리지, 스위치, 루핑) |
| | 05 | IP 주소와 서브넷 마스크 |
| | 06 | 스위치 (스패닝 트리, Catalyst, VLAN) |
| | 07 | 라우터 (라우팅 테이블, IOS 설정, 정적 라우팅) |
| Vol.2 | 08 | 라우팅 프로토콜 (RIP, OSPF) |
| | 09 | 라우터 심화 (ACL, HSRP, NAT) |
| | 10 | WAN |
| | 11 | 무선 |
| | 12 | IPv6 |

> [!NOTE]
> 책이 나온 지 꽤 돼서 IGRP, 프레임 릴레이, ISDN처럼 지금은 거의 쓰지 않는 기술도 들어 있다. 이런 부분은 개념만 가볍게 보고, 대신 EIGRP, 인터넷 VPN, 무선 컨트롤러(WLC), L2 보안처럼 지금 CCNA 범위에 있는 내용을 NetAcad 자료로 보강한다.

Vol.1이 끝나면 한 번, Vol.2 PART 09까지 끝나면 한 번, 마지막에 한 번 종합 토폴로지를 구성한다.

## 정리

- 범위는 Cisco 기반 네트워크 하나로 좁혔다
- 주교재는 후니의 쉽게 쓴 시스코 네트워킹 Vol.1, Vol.2, 실습 교재는 패킷트레이서를 이용한 네트워크 입문
- 실습은 Packet Tracer로 하고, Simulation 모드로 계층별 동작까지 확인한다
- 책 → 원리 확인 → 실습 → 정리 순서로 PART마다 반복한다

## 참고 자료

1. [Cisco Networking Academy](https://www.netacad.com)
2. [Cisco Packet Tracer 강좌](https://www.netacad.com/courses/packet-tracer)
3. [RFC 1122: Requirements for Internet Hosts](https://www.rfc-editor.org/rfc/rfc1122)
