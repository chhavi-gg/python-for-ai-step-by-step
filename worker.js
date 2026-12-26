// Runs Python in the browser with Pyodide (https://pyodide.org), away from the page itself.
const AT = 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/';
let python;
const loading = (async () => {
  importScripts(`${AT}pyodide.js`);
  python = await loadPyodide({ indexURL: AT });
  // Run the code in a fresh place each time, and shorten errors to the part you need.
  python.runPython(`
import io, sys, traceback
def _run(code):
    out, sys.stdout = sys.stdout, io.StringIO()
    problem = None
    try:
        exec(compile(code, "your code", "exec"), {"__name__": "__main__"})
    except SyntaxError as e:
        problem = f"Line {e.lineno}: {type(e).__name__}: {e.msg}"
    except BaseException as e:
        lines = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == "your code"]
        problem = f"Line {lines[-1] if lines else '?'}: {type(e).__name__}: {e}"
    text, sys.stdout = sys.stdout.getvalue(), out
    return [text[:20000], problem]
`);
  postMessage({ ready: true });
})().catch(() => postMessage({ failed: true }));

onmessage = async ({ data }) => {
  await loading;
  const result = python.globals.get('_run')(data.code);
  const [text, error] = result.toJs();
  result.destroy();
  postMessage({ turn: data.turn, text, error });
};
