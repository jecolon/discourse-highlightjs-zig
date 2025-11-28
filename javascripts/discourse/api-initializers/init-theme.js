import { apiInitializer } from "discourse/lib/api";

export default apiInitializer((api) => {

    // Edit zig_language_definition() in _dev/shared.js, and once done, copy it over here.
    // Read more in README.md
    function zig_language_definition() {
      const KEYWORDS =
        "pub align allowzero and asm async await break catch comptime|10 const continue defer " +
        "else enum errdefer export extern false fn for if inline noalias null or orelse packed promise " +
        "resume return linksection struct suspend nosuspend noinline callconv switch test threadlocal true try " +
        "undefined union unreachable usingnamespace var volatile while error";

      const TYPES = {
        className: "type",
        variants: [
          {
            // Numeric Types
            match:
              "\\b(f16|f32|f64|f128|u\\d+|i\\d+|isize|usize|comptime_int|comptime_float)\\b",
            relevance: 2,
          },
          {
            // C Types
            match:
              "\\b(c_short|c_ushort|c_int|c_uint|c_long|c_ulong|c_longlong|c_ulonglong|c_longdouble|c_void)\\b",
            relevance: 1,
          },
          {
            // Other Types
            match: "\\b(bool|void|noreturn|type|anyerror|anyframe|anytype)\\b",
            relevance: 0,
          },
        ],
      };

      const BUILT_IN = {
        className: "built_in",
        match: "@[_a-zA-Z][_a-zA-Z0-9]*",
      };

      const BUILT_IN_TEST = {
        begin: "@import\\(",
        relevance: 10,
      };

      const COMMENTTAGS = {
        variants: [
          {
            className: "comment-tag tag-todo",
            match: "TODO",
          },
          {
            className: "comment-tag tag-fixme",
            match: "FIXME",
          },
          {
            className: "comment-tag tag-xxx",
            match: "XXX",
          },
          {
            className: "comment-tag tag-note",
            match: "NOTE",
          },
        ],
        relevance: 0,
      };

      const COMMENTS = {
        className: "comment",
        variants: [
          {
            // Documentation
            begin: "//[!/](?=[^/])",
            end: "$",
          },
          {
            // Double Slash
            begin: "//",
            end: "$",
          },
        ],
        relevance: 0,
        contains: [COMMENTTAGS],
      };

      const STRINGCONTENT = {
        variants: [
          {
            // escape
            className: "string-escape",
            match: "\\\\([nrt'\"\\\\]|(x[0-9a-fA-F]{2})|(u\\{[0-9a-fA-F]+\\}))",
          },
          {
            // invalid string escape
            className: "string-escape-invalid",
            match: "\\\\.",
          },
        ],
        relevance: 0,
      };

      const IDENTIFIER = {
        variants: [
          {
            match: /([_a-zA-Z][_a-zA-Z0-9]*)/,
          },
          {
            begin: '@"',
            end: '"',
            contains: [STRINGCONTENT],
          },
        ],
        endsParent:true,
      };

      const FIELD_IDENTIFIER = {
        className: "field-identifier",
        begin: '\\.',
        excludeBegin: true,
        contains: [IDENTIFIER],
        relevance: 0,
      };

      const SINGLELINESTRINGS = {
        className: "string",
        variants: [
          {
            // Double Quotes
            begin: '"',
            end: '"',
          },
          {
            // Single Quotes
            begin: "\\'",
            end: "\\'",
          },
        ],
        contains: [STRINGCONTENT],
        relevance: 0,
      };

      const MULTILINESTRING = {
        className: "string",
            begin: "\\\\\\\\",
            end: "$",
        relevance: 0,
      };

      const OPERATORS = {
        className: "operator",
        variants: [
          {
            // C Pointer
            match: "\\[*c\\]",
          },
          {
            // Comparison
            match: "(==|!=)",
          },
          {
            // Arithmetic
            match: "(-%?|\\+%?|\\*%?|/|%)=?",
          },
          {
            // Bitwise
            match: "(<<%?|>>|!|&|\\^|\\|)=?",
          },
          {
            // Special
            match: "(==|\\+\\+|\\*\\*|->)",
          },
        ],
        relevance: 0,
      };

      const FUNCTION = {
        className: "function",
        beginKeywords: "fn",
        end: "\\(",
        excludeBegin: true,
        excludeEnd: true,
        contains: [IDENTIFIER],
        relevance: 0,
      };

      const NUMBERS = {
        className: "number",
        variants: [
          {
            // Float
            match: "\\b[0-9][0-9_]*(\\.[0-9][0-9_]*)?([eE][+-]?[0-9_]+)?\\b",
          },
          {
            // Decimal
            match: "\\b[0-9][0-9_]*\\b",
          },
          {
            // Hexadecimal
            match: "\\b0x[a-fA-F0-9_]+\\b",
          },
          {
            // Octal
            match: "\\b0o[0-7_]+\\b",
          },
          {
            // Binary
            match: "\\b0b[01_]+\\b",
          },
        ],
        relevance: 0,
      };

      const ZIG_DEFAULT_CONTAINS = [
        FIELD_IDENTIFIER,
        SINGLELINESTRINGS,
        MULTILINESTRING,
        COMMENTS,
        TYPES,
        FUNCTION,
        BUILT_IN,
        BUILT_IN_TEST,
        OPERATORS,
        NUMBERS,
      ];

      return {
        name: "Zig",
        aliases: ["zig"],
        keywords: {
          keyword: KEYWORDS,
          literal: "true false null undefined",
        },
        contains: ZIG_DEFAULT_CONTAINS,
      };
    }
    //
    // Add Zig language to HighlightJS
    // Adapted from: https://meta.discourse.org/t/hack-to-install-a-new-language-for-highlight-js-on-a-hosted-discourse/55818/7
    //
    api.registerHighlightJSLanguage("zig", zig_language_definition);
})

