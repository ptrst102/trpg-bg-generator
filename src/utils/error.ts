/**
 * unknown型のエラーからエラーメッセージを安全に抽出する
 */
export const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }

  return "An unknown error occurred";
};
