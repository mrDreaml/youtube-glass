import JetField from "../../shared-components/glass-field/index.js";

const patternFindReplaceTokenPositions = (pattern, replaceToken) => {
  const res = [];

  for (let i = 0; i < pattern.length; i++) {
    if (pattern[i] === replaceToken) {
      res.push(i);
    }
  }

  return res;
};

const patternBackspace = ({
  value,
  pattern,
  replaceToken,
  replaceTokensPositions,
  selectionStart,
  selectionEnd,
}) => {
  let resValue = "";

  if (selectionStart !== selectionEnd) {
    for (let i = 0; i < pattern.length; i++) {
      if (i >= selectionStart && i <= selectionEnd) {
        resValue += pattern[i];
      } else {
        resValue += value[i];
      }
    }
    return { value: resValue, selectionStart: resValue.indexOf(replaceToken) }
  }

  const nextReplaceIndexPosStart = replaceTokensPositions.findLast((index) => selectionStart > index);
  const nextReplaceIndexPosEnd = replaceTokensPositions.findLast(
    (index) => selectionEnd > index
  );
  if (!nextReplaceIndexPosStart || !nextReplaceIndexPosEnd) {
    return { value, selectionStart };
  }

  for (let i = 0; i < pattern.length; i++) {
    if (i >= nextReplaceIndexPosStart && i <= nextReplaceIndexPosEnd) {
      resValue += pattern[i];
    } else {
      resValue += value[i];
    }
  }

  return { value: resValue, selectionStart: nextReplaceIndexPosStart };
};

const patternInput = ({
  value,
  typedData,
  selectionStart,
  replaceToken,
  pattern,
}) => {
  const nextReplaceTokenPos = value.indexOf(replaceToken);
  if (nextReplaceTokenPos === -1) {
    return { value, selectionStart };
  }

  let resValue = "";
  for (let i = 0; i < value.length; i++) {
    if (i < nextReplaceTokenPos) {
      resValue += value[i];
    } else {
      if (typedData[i - nextReplaceTokenPos]) {
        resValue += typedData[i - nextReplaceTokenPos];
      } else {
        resValue += pattern[i];
      }
    }
  }

  return {
    value: value.replace(replaceToken, typedData),
    selectionStart: nextReplaceTokenPos + 1,
  };
};

const patternPaste = ({ pastedText, pattern, replaceToken }) => {
  const onlyNumbers = pastedText.replace(/\D/g, "");
  let value = pattern;
  for (let i = 0; i < onlyNumbers.length; i++) {
    value = value.replace(replaceToken, onlyNumbers[i]);
  }

  const selectionStart = value.indexOf(replaceToken)
  return { value, selectionStart };
};

class GlassMaskedField extends JetField {
  constructor() {
    super();
  }

  connectedCallback() {
    super.connectedCallback();

    const pattern = this.getAttribute("pattern");
    const replaceToken = this.getAttribute("replace-token");
    if (!pattern) {
      throw new Error("Pattern is required");
    }
    if (!replaceToken) {
      throw new Error("Replace token is Required");
    }
    if (!pattern.includes(replaceToken)) {
      throw new Error("Pattern has no replace token");
    }

    const replaceTokensPositions = patternFindReplaceTokenPositions(
      pattern,
      replaceToken
    );

    this.inputEl.value = pattern;
    let prevValue = this.inputEl.value;
    
    this.addEventListener("blur", (event) => {
      if (prevValue !== this.inputEl.value) {
        this.inputEl.dispatchEvent(new Event("change"));
      }
      prevValue = this.inputEl.value;
    });

    this.inputEl.addEventListener("beforeinput", (event) => {
      const { value } = event.target;
      event.preventDefault();
      if (isNaN(parseInt(event.data))) {
        return;
      }

      const updatedData = patternInput({
        value,
        typedData: event.data,
        selectionStart: this.inputEl.selectionStart,
        replaceToken,
        pattern,
      });
      event.target.value = updatedData.value;
      this.inputEl.setSelectionRange(
        updatedData.selectionStart,
        updatedData.selectionStart
      );
    });
    this.inputEl.addEventListener("keydown", (event) => {
      if (event.key === "Backspace") {
        event.preventDefault();
        const { value, selectionEnd, selectionStart } = this.inputEl;
        const updatedData = patternBackspace({
          value,
          pattern,
          replaceToken,
          replaceTokensPositions,
          selectionStart,
          selectionEnd,
        });
        this.inputEl.value = updatedData.value;
        this.inputEl.setSelectionRange(
          updatedData.selectionStart,
          updatedData.selectionStart
        );
      }
    });
    this.inputEl.addEventListener("paste", (event) => {
      const pastedText = event.clipboardData.getData("text/plain");
      if (!pastedText) return;
      
      setTimeout(() => {
        const { value, selectionStart } = patternPaste({ pastedText, pattern, replaceToken });
        this.inputEl.value = value
        this.inputEl.setSelectionRange(selectionStart, selectionStart);
      })
    });
  }
}

export default GlassMaskedField;
