/**
 * 본문 코드 블록(<pre>)마다 "복사" 버튼을 붙인다.
 * 본문 HTML은 dangerouslySetInnerHTML로 들어오므로 마운트 후 DOM에 직접 덧붙이고,
 * 본문이 다시 그려지면(bodyParts 변경) 호출자가 effect로 다시 호출한다.
 * mermaid 블록 안의 <pre>는 코드가 아니라 다이어그램 원본이라 제외.
 */

const COPIED_LABEL_MS = 1500;

/** 클립보드 API가 없는 환경(비보안 컨텍스트 등)용 폴백 */
function fallbackCopy(text: string): boolean {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // 권한 거부 등 — 폴백 시도
    }
  }
  return fallbackCopy(text);
}

export function attachCodeCopy(container: HTMLElement): () => void {
  for (const pre of container.querySelectorAll("pre")) {
    if (pre.closest(".mermaid-block")) continue;
    if (pre.parentElement?.classList.contains("code-block")) continue;

    const wrapper = document.createElement("div");
    wrapper.className = "code-block";
    pre.replaceWith(wrapper);
    wrapper.appendChild(pre);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "code-copy";
    button.textContent = "복사";
    button.setAttribute("aria-label", "코드 복사");
    wrapper.appendChild(button);
  }

  const timers = new Map<HTMLButtonElement, number>();

  const onClick = async (e: MouseEvent) => {
    const button = (e.target as HTMLElement).closest<HTMLButtonElement>("button.code-copy");
    if (!button || !container.contains(button)) return;
    const pre = button.parentElement?.querySelector("pre");
    if (!pre) return;

    const ok = await copyText(pre.textContent ?? "");
    button.textContent = ok ? "복사됨" : "복사 실패";
    const prev = timers.get(button);
    if (prev) window.clearTimeout(prev);
    timers.set(
      button,
      window.setTimeout(() => {
        button.textContent = "복사";
        timers.delete(button);
      }, COPIED_LABEL_MS),
    );
  };

  container.addEventListener("click", onClick);
  return () => {
    container.removeEventListener("click", onClick);
    timers.forEach((id) => window.clearTimeout(id));
  };
}
