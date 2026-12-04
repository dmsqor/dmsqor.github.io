---
title: OFDM 송수신기 시뮬레이터
summary: 다중경로 페이딩 채널에서 OFDM 변조·복조 과정을 구현하고, 변조 방식과 SNR에 따른 비트 오류율(BER)을 분석한 디지털 통신 과제
period:
  start: 2025-09-01
  end: 2025-12-15
tags: [디지털통신, 신호처리]
stack: [Python, NumPy, Matplotlib]
role: 개인 프로젝트 (디지털통신 수업)
team: 개인
github: https://github.com/
featured: true
---

> 📝 **샘플 게시물입니다.** 이 파일(`src/content/projects/ofdm-simulator.md`)을 고치거나 지우고 내 프로젝트로 바꿔주세요.

## 개요

Wi-Fi와 LTE/5G의 핵심인 OFDM을 직접 구현해 보며, 수식으로만 보던 개념을 코드와 그래프로 확인했습니다.

## 구현 내용

1. QPSK / 16-QAM / 64-QAM 심볼 매핑
2. IFFT + Cyclic Prefix 삽입
3. Rayleigh 다중경로 채널 + AWGN
4. LS 채널 추정과 단일 탭 등화(Equalization)
5. BER 측정 및 이론값 비교

```python
def ofdm_modulate(symbols, n_fft=64, cp_len=16):
    time = np.fft.ifft(symbols, n_fft)
    return np.concatenate([time[-cp_len:], time])
```

## 배운 점

- Cyclic Prefix 길이가 채널 지연 확산보다 짧아지면 BER이 급격히 나빠지는 것을 그래프로 확인
- 변조 차수를 높일수록 전송률은 오르지만, 같은 BER을 얻으려면 더 높은 SNR이 필요하다는 trade-off를 체감
