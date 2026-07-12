import { z } from "zod";
export let createPostSchema = {
  body: z
    .strictObject({
      content: z.string().optional(),
      tags: z.array(z.string()).optional(),
      files: z.array(z.object()).optional(),
      visibility: z.string().optional(),
    })
    .refine(
      (value) => {
        if (!value.content?.length && !value.files?.length) return false;
        return true;
      },
      { error: "content or files is required" },
    )
    .optional(),
};
