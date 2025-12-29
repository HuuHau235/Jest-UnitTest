import { toCamelCase, spinWords } from "./codeGame";

describe("toCamelCase", () => {
  test("dash-case → camelCase", () => {
    expect(toCamelCase("the-stealth-warrior"))
      .toBe("theStealthWarrior");
  });

  test("snake_case → camelCase", () => {
    expect(toCamelCase("the_stealth_warrior"))
      .toBe("theStealthWarrior");
  });

  test("giữ nguyên chữ cái đầu", () => {
    expect(toCamelCase("The_Stealth_Warrior"))
      .toBe("TheStealthWarrior");
  });

  test("chuỗi rỗng", () => {
    expect(toCamelCase(""))
      .toBe("");
  });
});

describe("spinWords", () => {
  test("đảo từ >= 5 ký tự", () => {
    expect(spinWords("Hey fellow warriors"))
      .toBe("Hey wollef sroirraw");
  });

  test("không đảo từ ngắn", () => {
    expect(spinWords("This is a test"))
      .toBe("This is a test");
  });

  test("đảo đúng từng từ", () => {
    expect(spinWords("This is another test"))
      .toBe("This is rehtona test");
  });
});

