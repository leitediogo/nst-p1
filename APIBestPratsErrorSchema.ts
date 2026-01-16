export const ErrorSchema = {
  Error: {
    description:
      "Used when an API throws an Error, typically with a HTTP error response-code (3xx, 4xx, 5xx)",
    type: "object",
    required: ["code", "reason"],
    properties: {
      code: {
        type: "string",
        description: "Application relevant detail, defined in the API or a common list of error codes.",
      },
      reason: {
        type: "string",
        description: "Explanation of the reason for the error which can be shown to a client user.",
      },
      message: {
        type: "string",
        description:
          "More details and corrective actions related to the error which can be shown to a client user.",
      },
      status: {
        type: "string",
        description: "HTTP Error code extension (e.g., repeating the 404 code).",
      },
      referenceError: {
        type: "string",
        format: "uri",
        description: "URI of documentation describing the error in detail.",
      },
    },
  },
};
