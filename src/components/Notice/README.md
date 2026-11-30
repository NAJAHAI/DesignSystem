An inline message with an icon, a spoken word and text: info, success, warning, error.

**Props.** `tone` ("info" default, "success", "warning", "danger"); `title` (the headline); `children` (optional detail); `onDismiss` (shows a close button). The word Note, Success, Warning or Error is added before the title so status never relies on colour. Danger uses `role="alert"`; the others `role="status"`.

**The consumer provides** plain sentences that say what happened and what to do next.

**Do.** Place it where the problem is; use `info` to state limits ("Healthcare agents handle administrative tasks only."). **Don't.** Do not stack more than two, and do not use it as a toast.
