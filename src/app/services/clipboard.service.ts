import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ClipboardService {

  /**
   * Copies text to clipboard with fallback for older browsers
   * @param text The text to copy
   * @returns Promise that resolves when copy is successful
   */
  async copyToClipboard(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      // Fallback for older browsers
      this.fallbackCopyToClipboard(text);
    }
  }

  /**
   * Fallback method for browsers that don't support navigator.clipboard
   * @param text The text to copy
   */
  private fallbackCopyToClipboard(text: string): void {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
      document.execCommand('copy');
    } catch (err) {
      console.error('Fallback: Could not copy text', err);
      throw new Error('Failed to copy text to clipboard');
    } finally {
      document.body.removeChild(textArea);
    }
  }
}
