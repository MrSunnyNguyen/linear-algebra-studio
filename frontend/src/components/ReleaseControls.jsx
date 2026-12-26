import React, { useEffect, useRef, useState } from 'react';
import { getMusic } from './winter.js';

export function AudioSettings({ lang }) {
    const vi = lang === 'vi';
    const [revision, refresh] = useState(0);
    const audio = getMusic();
    useEffect(() => {
        const timer = setInterval(() => refresh((n) => n + 1), 400);
        return () => clearInterval(timer);
    }, []);
    if (!audio) return null;
    return (
        <div className="las-audio">
            <span className="field-label">{vi ? 'Âm thanh' : 'Audio'}</span>
            <div className="segmented">
                <button
                    type="button"
                    onClick={() => {
                        audio.toggle();
                        refresh((n) => n + 1);
                    }}
                >
                    {audio.playing ? (vi ? 'Tạm dừng' : 'Pause') : vi ? 'Bật nhạc' : 'Play'}
                </button>
            </div>
            <label>
                {vi ? 'Bản nhạc' : 'Track'}
                <select
                    value={audio.song}
                    onChange={(e) => {
                        audio.change(e.target.value);
                        refresh((n) => n + 1);
                    }}
                >
                    {audio.titles.map((name, i) => (
                        <option key={i} value={i}>
                            {name}
                        </option>
                    ))}
                </select>
            </label>
            {['music', 'effects'].map((key) => (
                <label key={key}>
                    {key === 'music'
                        ? vi
                            ? 'Nhạc nền'
                            : 'Background music'
                        : vi
                          ? 'Hiệu ứng'
                          : 'Sound effects'}
                    <output>{audio[key]}%</output>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={audio[key]}
                        onChange={(e) => {
                            audio.volume(key, e.target.value);
                            refresh((n) => n + 1);
                        }}
                    />
                </label>
            ))}
        </div>
    );
}
export function TransferDialog({ pending, model, lang }) {
    const ref = useRef(null),
        vi = lang === 'vi';
    useEffect(() => {
        if (pending && !ref.current.open) ref.current.showModal();
        if (!pending && ref.current.open) ref.current.close();
    }, [pending]);
    const canKeep = pending?.choices.some((choice) => choice.id !== 'default');
    return (
        <dialog
            aria-labelledby="transfer-title"
            aria-describedby="transfer-details"
            className="las-transfer"
            ref={ref}
            onCancel={(e) => {
                e.preventDefault();
                model.finishTransfer(null);
            }}
        >
            <h2 id="transfer-title">
                {canKeep
                    ? vi
                        ? 'Giữ dữ liệu đã nhập?'
                        : 'Keep your entries?'
                    : vi
                      ? 'Không thể chuyển dữ liệu'
                      : 'These entries cannot be carried over'}
            </h2>
            <p id="transfer-details">
                {canKeep
                    ? vi
                        ? 'Chọn dữ liệu muốn giữ. Các ô còn lại sẽ dùng dữ liệu mẫu. Hãy kiểm tra kích thước trước khi tính.'
                        : 'Choose what to keep. Other fields use sample values. Check the dimensions before calculating.'
                    : vi
                      ? 'Dữ liệu hiện tại không phù hợp với định dạng đầu vào mới. Dùng dữ liệu mẫu hoặc quay lại để giữ nguyên bài đang làm.'
                      : 'Your entries do not fit the new input format. Use sample values or cancel to keep working on the current problem.'}
            </p>
            <div className="las-transfer-actions">
                {pending?.choices.map((c) => (
                    <button
                        key={c.id}
                        className={c.id === 'default' ? 'secondary' : 'primary'}
                        onClick={() => model.finishTransfer(c.id)}
                    >
                        {c.label}
                    </button>
                ))}
                <button className="secondary" onClick={() => model.finishTransfer(null)}>
                    {vi ? 'Quay lại' : 'Cancel'}
                </button>
            </div>
        </dialog>
    );
}
