/**
 * テキストを音声で読み上げます（Web Speech API）
 * @param text 読み上げるテキスト
 */
export const speak = (text: string) => {
    if (!('speechSynthesis' in window)) {
        console.warn("TTS not supported.");
        return;
    }
    const uttr = new SpeechSynthesisUtterance(text);
    uttr.lang = 'ja-JP';
    uttr.rate = 1.0;
    speechSynthesis.speak(uttr);
};
