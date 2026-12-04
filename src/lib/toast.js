// Fire-and-forget toasts: toast('Email copied'). Rendered by <Toaster />.
export const toast = (message) => window.dispatchEvent(new CustomEvent('app:toast', { detail: message }));

export const copyText = async (text, message = 'Copied to clipboard') => {
  try {
    await navigator.clipboard.writeText(text);
    toast(message);
    return true;
  } catch {
    toast('Couldn’t copy. Select the text instead.');
    return false;
  }
};
