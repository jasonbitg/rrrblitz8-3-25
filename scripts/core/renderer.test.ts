import { describe, it, expect, beforeAll, vi } from 'vitest';
import { GameRenderer } from './renderer';

// Mock WebGL context
beforeAll(() => {
  HTMLCanvasElement.prototype.getContext = () => {
    return {
        getExtension: vi.fn(),
        getParameter: vi.fn(),
        createShader: vi.fn(),
        shaderSource: vi.fn(),
        compileShader: vi.fn(),
        getShaderParameter: vi.fn(),
        createProgram: vi.fn(),
        attachShader: vi.fn(),
        linkProgram: vi.fn(),
        getProgramParameter: vi.fn(),
        useProgram: vi.fn(),
        createBuffer: vi.fn(),
        bindBuffer: vi.fn(),
        bufferData: vi.fn(),
        vertexAttribPointer: vi.fn(),
        enableVertexAttribArray: vi.fn(),
        clear: vi.fn(),
        clearColor: vi.fn(),
        viewport: vi.fn(),
    } as any;
  };
});

describe('GameRenderer', () => {
  it('should instantiate without throwing an error', () => {
    const canvas = document.createElement('canvas');
    expect(() => new GameRenderer(canvas)).not.toThrow();
  });
});
