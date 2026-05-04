import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import Analyzing from '../Analyzing.jsx';

// Mock the mediapipe module
vi.mock('../../lib/mediapipe.js', () => ({
  initFaceMesh: vi.fn(),
  detectFace: vi.fn(),
}));

import { initFaceMesh, detectFace } from '../../lib/mediapipe.js';

const mockCapturedImage = 'data:image/png;base64,fake';

// jsdom doesn't fire Image.onload — mock the constructor
let pendingImg = null;
globalThis.Image = class {
  constructor() {
    this._src = '';
    this.onload = null;
    this.onerror = null;
    pendingImg = this;
  }
  set src(v) {
    this._src = v;
    // Fire onload on next microtask
    queueMicrotask(() => {
      if (typeof this.onload === 'function') this.onload();
    });
  }
  get src() {
    return this._src;
  }
};

function renderAnalyzing(props = {}) {
  return render(
    <Analyzing
      onNavigate={vi.fn()}
      capturedImage={mockCapturedImage}
      zodiacData={null}
      {...props}
    />,
  );
}

describe('Analyzing', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    pendingImg = null;
  });

  it('renders loading UI', () => {
    initFaceMesh.mockResolvedValue({});
    detectFace.mockReturnValue(new Promise(() => {})); // never resolves
    renderAnalyzing();
    expect(screen.getByText('AI 面相分析中')).toBeInTheDocument();
  });

  it('shows rotating tips', () => {
    initFaceMesh.mockResolvedValue({});
    detectFace.mockReturnValue(new Promise(() => {}));
    renderAnalyzing();
    expect(screen.getByText(/正在分析/)).toBeInTheDocument();
  });

  it('calls initFaceMesh then detectFace in order', async () => {
    const callOrder = [];
    initFaceMesh.mockImplementation(async () => {
      callOrder.push('init');
      return {};
    });
    detectFace.mockImplementation(async () => {
      callOrder.push('detect');
      return { success: true, landmarks: [{ x: 0.5, y: 0.5, z: 0 }] };
    });

    renderAnalyzing();

    await waitFor(() => {
      expect(callOrder).toEqual(['init', 'detect']);
    });
  });

  it('passes AUTO delegate to initFaceMesh', async () => {
    initFaceMesh.mockResolvedValue({});
    detectFace.mockResolvedValue({ success: true, landmarks: [] });

    renderAnalyzing();

    await waitFor(() => {
      expect(initFaceMesh).toHaveBeenCalledWith(
        expect.objectContaining({ delegate: 'AUTO' }),
      );
    });
  });

  it('navigates to result on successful detection', async () => {
    const onNavigate = vi.fn();
    const landmarks = [{ x: 0.5, y: 0.5, z: 0 }];
    initFaceMesh.mockResolvedValue({});
    detectFace.mockResolvedValue({ success: true, landmarks });

    renderAnalyzing({ onNavigate, zodiacData: { sign: 'aries' } });

    await waitFor(() => {
      expect(onNavigate).toHaveBeenCalledWith('result', {
        capturedImage: mockCapturedImage,
        landmarks,
        zodiacData: { sign: 'aries' },
      });
    });
  });

  it('shows error on no_face_detected', async () => {
    initFaceMesh.mockResolvedValue({});
    detectFace.mockResolvedValue({ success: false, landmarks: [], error: 'no_face_detected' });

    renderAnalyzing();

    await waitFor(() => {
      expect(screen.getByText('未检测到面部，请重新拍摄')).toBeInTheDocument();
    });
  });

  it('shows error on multiple_faces_detected', async () => {
    initFaceMesh.mockResolvedValue({});
    detectFace.mockResolvedValue({ success: false, landmarks: [], error: 'multiple_faces_detected' });

    renderAnalyzing();

    await waitFor(() => {
      expect(screen.getByText('检测到多张面孔，请确保只有一人在画面中')).toBeInTheDocument();
    });
  });

  it('shows error on detection failure', async () => {
    initFaceMesh.mockResolvedValue({});
    detectFace.mockResolvedValue({ success: false, landmarks: [], error: 'some_error' });

    renderAnalyzing();

    await waitFor(() => {
      expect(screen.getByText('面部检测失败，请重新拍摄')).toBeInTheDocument();
    });
  });

  it('shows error when initFaceMesh throws', async () => {
    initFaceMesh.mockRejectedValue(new Error('model load failed'));

    renderAnalyzing();

    await waitFor(() => {
      expect(screen.getByText(/分析出错: model load failed/)).toBeInTheDocument();
    });
  });

  it('shows retry button on error', async () => {
    initFaceMesh.mockResolvedValue({});
    detectFace.mockResolvedValue({ success: false, landmarks: [], error: 'no_face_detected' });

    const onNavigate = vi.fn();
    renderAnalyzing({ onNavigate });

    await waitFor(() => {
      expect(screen.getByText('重新拍摄')).toBeInTheDocument();
    });
  });

  it('does not analyze when capturedImage is null', () => {
    render(
      <Analyzing
        onNavigate={vi.fn()}
        capturedImage={null}
        zodiacData={null}
      />,
    );
    expect(initFaceMesh).not.toHaveBeenCalled();
    expect(detectFace).not.toHaveBeenCalled();
  });
});
