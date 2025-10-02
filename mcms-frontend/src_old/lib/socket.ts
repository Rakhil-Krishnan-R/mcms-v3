import { ENV } from "../config/env";
import { io, Socket } from "socket.io-client";

// Real socket (used when MOCK=false)
export const realSocket = () => io(ENV.SOCKET_URL, { autoConnect: true });

// Mock socket using a tiny event emitter
type Listener = (...args:any[]) => void;
class MockSocket {
  private listeners: Record<string, Listener[]> = {};
  on(ev: string, cb: Listener) { (this.listeners[ev] ||= []).push(cb); return this; }
  off(ev: string, cb: Listener) { this.listeners[ev] = (this.listeners[ev]||[]).filter(x=>x!==cb); return this; }
  emit(ev: string, ...args:any[]) { (this.listeners[ev]||[]).forEach(cb=>cb(...args)); return true; }
  connect() { setTimeout(()=>this.emit("connect"), 10); return this; }
  disconnect() { this.emit("disconnect"); return this; }
}
export const mockSocket = () => new MockSocket() as unknown as Socket;

// Selector
export const getSocket = () => ENV.MOCK ? mockSocket() : realSocket();
