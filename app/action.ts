"use server"

import OpenAI from "openai"

type FormState = {
    caption?: string
    error?: string
}

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
    defaultHeaders: {
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "AI Caption Generator"
    }
})
console.log(process.env.OPENROUTER_API_KEY)

export async function generateCaptionAction(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {

    const description = formData.get("description") as string

    if (!description) {
        return {
            error: "Please enter a description"
        }
    }

    try {

        const prompt = `
You are an expert social media manager.

Generate an engaging Instagram caption and 10 trending hashtags for this post.

Post Description:
${description}

Format the response exactly like this:

Caption:
<caption text>

Hashtags:
#tag1 #tag2 #tag3 #tag4 #tag5 #tag6 #tag7 #tag8 #tag9 #tag10
`

        const completion = await openai.chat.completions.create({
            model: "meta-llama/llama-3.1-8b-instruct",
            messages: [
                {
                    role: "system",
                    content: "You create engaging Instagram captions."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 200
        })

        const caption = completion.choices[0].message.content

        return {
            caption: caption || "No caption generated"
        }

    } catch (error) {
        console.error("OpenRouter Error:", error)

        return {
            error: "Failed to generate caption. Please try again."
        }
    }
}