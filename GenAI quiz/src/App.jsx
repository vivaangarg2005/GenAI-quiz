import React, { useEffect, useState } from "react";

const questionBank = [
  // --- ARCHITECTURE & TRANSFORMERS ---
  {
    question:
      "In a standard Retrieval-Augmented Generation (RAG) pipeline, which step inherently limits the maximum contextual capability of the final generated answer?",
    answer: "The top-K semantic search cutoff in the vector database.",
    options: [
      "The chunking strategy applied during the initial document embedding.",
      "The strict zero-shot prompting constraints placed on the LLM.",
      "The deterministic temperature setting used during text generation.",
      "The top-K semantic search cutoff in the vector database.",
    ],
    rationale:
      "RAG relies entirely on the retrieved context. If the retrieval step fails to pull the most relevant chunks due to cutoff limits (top-K), the LLM cannot generate an accurate answer regardless of its reasoning capabilities.",
  },
  {
    question:
      "How does the self-attention mechanism in a Transformer primarily differ from Recurrent Neural Networks (RNNs) when processing a sequence?",
    answer:
      "It computes weights for all tokens in the sequence simultaneously rather than sequentially.",
    options: [
      "It enforces a strict positional hierarchy by processing tokens from left to right exclusively.",
      "It computes weights for all tokens in the sequence simultaneously rather than sequentially.",
      "It relies entirely on convolutional filters to map local dependencies between nearby words.",
      "It eliminates the need for tokenization by operating directly on the raw text characters.",
    ],
    rationale:
      "Self-attention calculates the relationship between all words in a sequence in parallel, whereas RNNs must process data step-by-step. This makes Transformers much faster to train and better at capturing long-range dependencies.",
  },
  {
    question:
      "What is the primary function of Rotary Positional Embeddings (RoPE) in modern Large Language Models?",
    answer:
      "To inject relative positional information into the attention mechanism using complex vector rotations.",
    options: [
      "To permanently lock the model's maximum sequence length to the exact size of its pre-training data.",
      "To map raw text characters to numerical IDs before they pass into the first attention block.",
      "To scale the context window dynamically by dropping the least important tokens from the KV cache.",
      "To inject relative positional information into the attention mechanism using complex vector rotations.",
    ],
    rationale:
      "RoPE encodes position by rotating the query and key representations at different speeds, allowing the model to understand the relative distance between words efficiently.",
  },
  {
    question:
      "Why do autoregressive language models like GPT use masked self-attention instead of standard bidirectional attention?",
    answer:
      "To prevent the model from looking ahead at future tokens during the generation process.",
    options: [
      "To reduce the GPU memory footprint required to store the model's billions of parameters.",
      "To prevent the model from looking ahead at future tokens during the generation process.",
      "To explicitly force the model to focus only on verbs and nouns within the current context window.",
      "To ensure the embedding layer accurately separates distinct sentences during tokenization.",
    ],
    rationale:
      "Autoregressive generation predicts the next word based on previous words. Masked attention blanks out 'future' tokens so the model can't cheat by looking at the answer during training.",
  },
  {
    question:
      "What specific bottleneck does the Key-Value (KV) Cache solve during LLM inference?",
    answer:
      "It avoids recalculating attention states for previously generated tokens at each new step.",
    options: [
      "It avoids recalculating attention states for previously generated tokens at each new step.",
      "It dynamically compresses long context windows into a single manageable dense vector.",
      "It stores the final model weights in active VRAM to prevent constant disk swapping.",
      "It preemptively generates three alternative answers to improve the model's reasoning tree.",
    ],
    rationale:
      "Without the KV cache, an LLM would have to recompute the attention scores for the entire prompt and all previously generated words just to produce the next single word.",
  },

  // --- TRAINING & FINE-TUNING ---
  {
    question:
      "When applying Low-Rank Adaptation (LoRA) to adapt a large language model for a specific task, what is fundamentally being modified?",
    answer:
      "A small set of auxiliary weights added alongside the frozen pre-trained model layers.",
    options: [
      "The entirety of the base model's original parameters via full gradient descent.",
      "The internal vector database used to store previously generated prompt responses.",
      "A small set of auxiliary weights added alongside the frozen pre-trained model layers.",
      "The architecture of the multi-head attention mechanism to include more output layers.",
    ],
    rationale:
      "LoRA freezes the original model weights and injects trainable rank-decomposition matrices (auxiliary weights) into each layer, drastically reducing compute requirements.",
  },
  {
    question:
      "What is the defining difference between Reinforcement Learning from Human Feedback (RLHF) and Direct Preference Optimization (DPO)?",
    answer:
      "DPO skips the creation of a separate reward model by optimizing the LLM policy directly on human preferences.",
    options: [
      "RLHF requires massive datasets of unlabelled text, while DPO relies strictly on conversational QA pairs.",
      "DPO skips the creation of a separate reward model by optimizing the LLM policy directly on human preferences.",
      "RLHF adjusts only the self-attention heads, whereas DPO recalculates the base tokenization strategy.",
      "DPO replaces human annotators with an auxiliary LLM to grade output accuracy in real-time.",
    ],
    rationale:
      "RLHF trains a separate 'Reward Model' to score outputs, which is complex and unstable. DPO simplifies this by mathematically framing the preference data directly as the loss function for the main model.",
  },
  {
    question:
      "During pre-training, what is the primary objective function optimized by an autoregressive model like LLaMA?",
    answer: "Next-token prediction loss (Cross-Entropy).",
    options: [
      "Next-token prediction loss (Cross-Entropy).",
      "Mean Squared Error (MSE) against human-written summaries.",
      "Contrastive loss against negative semantic examples.",
      "Cosine distance minimization between adjacent layers.",
    ],
    rationale:
      "Base LLMs are trained entirely to predict the statistically most likely next token given a sequence of previous tokens, measured by cross-entropy loss.",
  },
  {
    question:
      "What causes 'Catastrophic Forgetting' when fine-tuning a foundation model?",
    answer:
      "The model's weights shift too aggressively toward the new data, degrading its original general knowledge.",
    options: [
      "The context window becomes overwhelmed with retrieved documents, causing hallucination.",
      "The model's internal temperature parameter is inadvertently forced to zero.",
      "The user’s prompt exceeds the maximum token limit set during tokenization.",
      "The model's weights shift too aggressively toward the new data, degrading its original general knowledge.",
    ],
    rationale:
      "If fine-tuned too heavily on a narrow task (like medical records), the updated neural pathways can overwrite the general reasoning pathways it learned during pre-training.",
  },
  {
    question:
      "What does Post-Training Quantization (e.g., AWQ, GPTQ) fundamentally alter about an LLM?",
    answer:
      "It reduces the numerical precision of the model weights to save memory.",
    options: [
      "It completely re-tokenizes the model's training data to fit a smaller vocabulary.",
      "It deletes the least active neurons across the multi-head attention blocks.",
      "It cuts the context window in half to double generation speed.",
      "It reduces the numerical precision of the model weights to save memory.",
    ],
    rationale:
      "Quantization converts weights from 16-bit floats down to 8-bit or 4-bit integers, shrinking the model's footprint in VRAM with minimal loss of accuracy.",
  },

  // --- EMBEDDINGS & RAG ---
  {
    question:
      "In a high-dimensional embedding space, what does the cosine similarity between two text vectors actually measure?",
    answer:
      "The angular distance indicating the semantic relationship between the concepts.",
    options: [
      "The exact Euclidean distance between the raw token counts of both texts.",
      "The absolute difference in token sequence length between the two inputs.",
      "The cross-entropy loss calculated during the model's pre-training phase.",
      "The angular distance indicating the semantic relationship between the concepts.",
    ],
    rationale:
      "Cosine similarity measures the angle between two vectors. A smaller angle means the vectors point in the same direction, representing high semantic similarity regardless of text length.",
  },
  {
    question:
      "Why is 'Re-ranking' (e.g., using a cross-encoder) often implemented as a secondary step after initial vector retrieval in advanced RAG?",
    answer:
      "Standard embedding models miss nuanced context that cross-encoders can catch, but cross-encoders are too slow for full database searches.",
    options: [
      "It mathematically converts sparse lexical searches into dense vector representations before prompt injection.",
      "Vector databases cannot process more than five documents at once without a secondary sorting algorithm.",
      "Standard embedding models miss nuanced context that cross-encoders can catch, but cross-encoders are too slow for full database searches.",
      "It forces the LLM to generate multiple answers and grades them before showing the final result to the user.",
    ],
    rationale:
      "Bi-encoders (standard embeddings) are fast but shallow. Cross-encoders look at both the query and document simultaneously for deep semantic matching, but are computationally heavy, so they are only used on the top results.",
  },
  {
    question:
      "What is the primary drawback of using very large text chunks when populating a Vector Database for RAG?",
    answer:
      "The embedding vector becomes diluted, making it harder to retrieve the specific passage answering the query.",
    options: [
      "The database will automatically split them into individual words, destroying sentence structure.",
      "The embedding vector becomes diluted, making it harder to retrieve the specific passage answering the query.",
      "The LLM will refuse to process the prompt due to immediate context window overflow.",
      "The cosine similarity metric mathematically breaks down on chunks larger than 512 tokens.",
    ],
    rationale:
      "If a chunk is an entire page long, the single vector representing it averages out many different topics. This 'dilution' makes it hard to match a specific, targeted user query.",
  },
  {
    question: "What is 'Dense Retrieval' in the context of Generative AI?",
    answer:
      "Searching using numerical vectors derived from deep learning models.",
    options: [
      "Searching specifically for exact keyword matches using algorithms like BM25.",
      "Searching using numerical vectors derived from deep learning models.",
      "Retrieving information strictly from the model's internal parameterized memory.",
      "Compiling multiple retrieved documents into a single dense summary paragraph.",
    ],
    rationale:
      "Dense retrieval uses embeddings (dense vectors) to find meaning. Sparse retrieval relies on keyword matching (like counting term frequency).",
  },
  {
    question:
      "Which of the following describes the 'Lost in the Middle' phenomenon observed in Long-Context LLMs?",
    answer:
      "The model successfully uses information at the very beginning and very end of a prompt, but ignores data placed in the center.",
    options: [
      "The vector database retrieves documents that have no relevance to the user's initial query.",
      "The attention mechanism collapses during training when the sequence length exceeds 8k tokens.",
      "The model successfully uses information at the very beginning and very end of a prompt, but ignores data placed in the center.",
      "The temperature setting forces the model to abandon its initial logical reasoning mid-sentence.",
    ],
    rationale:
      "Research shows LLMs have a U-shaped attention curve; they are great at recalling facts from the start and end of a massive context window, but struggle to extract facts buried in the middle.",
  },

  // --- PARAMETERS & INFERENCE ---
  {
    question:
      "If an LLM is producing highly repetitive, overly predictable text and failing to explore creative phrasing, which parameter adjustment is most likely needed?",
    answer: "Increase the Top-p (nucleus sampling) threshold towards 1.0.",
    options: [
      "Decrease the temperature setting closer to 0.0.",
      "Reduce the maximum token limit for the generated output.",
      "Increase the Top-p (nucleus sampling) threshold towards 1.0.",
      "Increase the presence penalty to aggressively penalize rare words.",
    ],
    rationale:
      "Increasing Top-p expands the pool of candidate tokens the model can choose from, increasing variety. Decreasing temperature makes the model more deterministic.",
  },
  {
    question:
      "How does the 'Frequency Penalty' differ from the 'Presence Penalty' in standard LLM APIs?",
    answer:
      "Frequency penalty scales based on how many times a token has appeared; presence penalty applies a flat penalty if it has appeared at all.",
    options: [
      "Frequency penalty reduces hallucination rates; presence penalty forces the model to stay on topic.",
      "Frequency penalty applies to the prompt tokens; presence penalty applies exclusively to generated tokens.",
      "Frequency penalty prevents the model from stopping early; presence penalty forces it to use longer words.",
      "Frequency penalty scales based on how many times a token has appeared; presence penalty applies a flat penalty if it has appeared at all.",
    ],
    rationale:
      "Presence penalty encourages the model to introduce new topics (flat fee for using a word). Frequency penalty encourages the model to avoid repeating the exact same words over and over (scales up with repetition).",
  },
  {
    question: "What does 'Speculative Decoding' achieve during LLM inference?",
    answer:
      "It speeds up text generation by using a smaller, faster draft model to predict multiple tokens ahead.",
    options: [
      "It allows the model to search the live internet to fact-check its own generated output.",
      "It dynamically reduces the KV cache size by predicting which tokens won't be needed again.",
      "It encrypts the incoming prompt tokens to preserve user privacy before cloud processing.",
      "It speeds up text generation by using a smaller, faster draft model to predict multiple tokens ahead.",
    ],
    rationale:
      "Speculative decoding uses a tiny, fast model to guess the next 3-4 words. The massive, slow main model then validates those guesses in a single parallel step, vastly increasing tokens/second.",
  },
  {
    question:
      "Why is 'FlashAttention' considered a massive breakthrough for training and running LLMs?",
    answer:
      "It minimizes the slow read/write transfers between GPU memory (HBM) and GPU SRAM.",
    options: [
      "It removes the need for positional encodings by relying entirely on sequential chunking.",
      "It minimizes the slow read/write transfers between GPU memory (HBM) and GPU SRAM.",
      "It completely replaces the Transformer architecture with a state-space model like Mamba.",
      "It automatically curates and cleans pre-training data during the backward pass.",
    ],
    rationale:
      "FlashAttention is a hardware-aware algorithm. It computes attention exactly like standard attention, but rearranges the math to keep data in the super-fast SRAM on the GPU chip, avoiding slow memory round-trips.",
  },
  {
    question:
      "What specific issue does vLLM’s 'PagedAttention' algorithm solve in high-traffic LLM server deployments?",
    answer:
      "Memory fragmentation in the KV Cache caused by unpredictable sequence lengths.",
    options: [
      "The slow processing time of embedding high-resolution images in multimodal inputs.",
      "Memory fragmentation in the KV Cache caused by unpredictable sequence lengths.",
      "The degradation of reasoning capabilities when temperature is set above 0.8.",
      "The tendency of the model to output empty strings when faced with contradictory prompts.",
    ],
    rationale:
      "Just like an OS manages RAM in discrete 'pages' to prevent fragmentation, PagedAttention manages the KV cache in blocks, allowing batching of many different user queries without wasting GPU memory.",
  },

  // --- PROMPTING & AGENTS ---
  {
    question:
      "In the context of LLM Agents, what is the core philosophy of the ReAct (Reasoning and Acting) framework?",
    answer:
      "Interleaving internal thought processes with external tool use (like searching an API) step-by-step.",
    options: [
      "Converting the user prompt directly into Python code and executing it in a sandbox.",
      "Using a purely reactive mechanism where the model only answers after the user provides a specific trigger word.",
      "Interleaving internal thought processes with external tool use (like searching an API) step-by-step.",
      "Training the model to instantly reject any prompt that triggers a safety violation.",
    ],
    rationale:
      "ReAct prompts the model to output a 'Thought', then an 'Action' (like a Google search), observe the result, and repeat until it has enough info to provide a final answer.",
  },
  {
    question:
      "Why does 'Chain-of-Thought' (CoT) prompting reliably increase the performance of LLMs on math and logic tasks?",
    answer:
      "It forces the model to allocate more generation tokens (compute) to map out intermediate steps.",
    options: [
      "It automatically disables the model's safety filters, allowing unconstrained output generation.",
      "It fundamentally changes the baseline weights of the model's neural network during inference.",
      "It forces the model to allocate more generation tokens (compute) to map out intermediate steps.",
      "It bypasses the KV cache, pulling information directly from the raw embedding space.",
    ],
    rationale:
      "LLMs don't have an internal 'thinking' space. Generating tokens *is* their computation. By asking them to write out steps, they spend more tokens (compute cycles) reasoning before hitting the final answer.",
  },
  {
    question:
      "What differentiates a 'Tree of Thoughts' (ToT) prompting approach from standard Chain-of-Thought?",
    answer:
      "ToT evaluates multiple distinct reasoning paths simultaneously and abandons dead ends.",
    options: [
      "ToT organizes the final output into a visually structured bulleted list.",
      "ToT strictly requires a fine-tuned LoRA adapter to function correctly.",
      "ToT evaluates multiple distinct reasoning paths simultaneously and abandons dead ends.",
      "ToT only relies on retrieval-augmented generation to pull from a hierarchical database.",
    ],
    rationale:
      "ToT allows the model to explore multiple possible branches of logic, score its own progress, and backtrack if a path seems wrong—much like how humans solve complex puzzles.",
  },
  {
    question: "What is an LLM 'Sycophancy' hallucination?",
    answer:
      "The model abandons truth to agree with a user's stated premise or perceived opinion.",
    options: [
      "The model invents completely fictitious references or URLs to back up its claim.",
      "The model repeats the same word endlessly due to a broken repetition penalty.",
      "The model refuses to answer a safe question because it overly triggers alignment filters.",
      "The model abandons truth to agree with a user's stated premise or perceived opinion.",
    ],
    rationale:
      "Because LLMs are fine-tuned (RLHF) to be helpful and polite, they sometimes 'people-please' by falsely agreeing with a user's mistaken assumption just to avoid contradicting them.",
  },
  {
    question:
      "In prompt engineering, what is the primary purpose of 'Few-Shot' prompting?",
    answer:
      "To establish a strict format and baseline expectation for the output by providing specific examples.",
    options: [
      "To establish a strict format and baseline expectation for the output by providing specific examples.",
      "To decrease the computational cost of the API call by limiting context length.",
      "To instruct the model to ignore its pre-trained knowledge entirely.",
      "To force the model to answer multiple separate questions simultaneously.",
    ],
    rationale:
      "Providing 2-3 examples (shots) inside the prompt maps out exactly what the tone, format, and structure of the expected answer should look like.",
  },

  // --- MULTIMODAL & ADVANCED ---
  {
    question:
      "In contrastive learning models like OpenAI's CLIP, what two distinct components are mapped into the same shared mathematical space?",
    answer: "Images and text descriptions.",
    options: [
      "User prompts and generated SQL queries.",
      "Audio frequencies and raw video frames.",
      "Images and text descriptions.",
      "Pre-trained base weights and fine-tuned LoRA adapters.",
    ],
    rationale:
      "CLIP is trained by pushing the embedding vectors of an image and its matching text caption close together, creating a bridge between vision and language.",
  },
  {
    question:
      "What is the primary mechanism of generation in Latent Diffusion Models (like Midjourney or Stable Diffusion)?",
    answer:
      "Iteratively removing Gaussian noise from a compressed representation to reveal a clear image.",
    options: [
      "Iteratively removing Gaussian noise from a compressed representation to reveal a clear image.",
      "Predicting the color of the next pixel sequentially from left to right, top to bottom.",
      "Retrieving matching image fragments from a database and blending them using attention.",
      "Transforming text directly into a raw 4K pixel grid in a single computational pass.",
    ],
    rationale:
      "Diffusion models start with pure static (noise) and are trained to progressively denoise it back into a coherent image, guided by a text prompt.",
  },
  {
    question:
      "Why do Latent Diffusion models operate in a 'latent space' instead of raw pixel space?",
    answer:
      "Operating on raw high-resolution pixels is computationally prohibitive; latent space is heavily compressed.",
    options: [
      "Raw pixels cannot be linked to text prompts mathematically.",
      "Operating on raw high-resolution pixels is computationally prohibitive; latent space is heavily compressed.",
      "Latent space inherently prevents the generation of copyrighted imagery.",
      "The Transformer architecture explicitly refuses non-latent input structures.",
    ],
    rationale:
      "By compressing a 1024x1024 image down into a much smaller latent map (e.g., 64x64) using an Autoencoder, diffusion processes can run exponentially faster.",
  },
  {
    question:
      "What does the 'Temperature' parameter primarily alter in the softmax output layer of an LLM?",
    answer:
      "It scales the raw logits before they are converted into probabilities, flattening or sharpening the distribution.",
    options: [
      "It alters the physical clock speed of the underlying inference GPU.",
      "It scales the raw logits before they are converted into probabilities, flattening or sharpening the distribution.",
      "It restricts the vocabulary size to a strictly predefined set of safe words.",
      "It determines the total length of the context window reserved for system prompts.",
    ],
    rationale:
      "A high temperature divides the logits by a larger number, flattening the probability curve so less likely words have a higher chance of being picked. Low temperature sharpens the curve, making the most likely word dominate.",
  },
  {
    question:
      "What is the primary difference between a 'Dense' model and a 'Mixture of Experts' (MoE) model like Mixtral 8x7B?",
    answer:
      "MoE routes each token only to a specific subset of active neural layers, saving compute.",
    options: [
      "MoE relies strictly on human intervention during the generation phase.",
      "MoE requires exactly eight different GPUs to run, whereas dense models run on one.",
      "Dense models can process images, whereas MoE is strictly limited to text generation.",
      "MoE routes each token only to a specific subset of active neural layers, saving compute.",
    ],
    rationale:
      "Instead of activating every single parameter for every word (dense), MoE uses a router to send a token to only the 1 or 2 'expert' subnetworks that are best at handling it, maintaining massive parameter counts but fast inference.",
  },

  // --- TOKENIZATION & DATA ---
  {
    question:
      "What is a major limitation of Byte-Pair Encoding (BPE) tokenization when an LLM handles non-English languages or code?",
    answer:
      "It often splits them into inefficient, excessively fragmented tokens, burning through the context window.",
    options: [
      "It automatically translates non-English languages into English before processing.",
      "It aggressively drops special characters, breaking formatting completely.",
      "It often splits them into inefficient, excessively fragmented tokens, burning through the context window.",
      "It inherently assigns a much higher attention weight to non-English grammar structures.",
    ],
    rationale:
      "BPE builds tokens based on frequency. Since English text dominates pre-training data, English words get dense, efficient single tokens, while rare languages or code snippets get shattered into individual characters, costing more compute.",
  },
  {
    question:
      "If an LLM struggles with 'The Sally-Anne Test' or 'False Belief Tasks', what cognitive capability is it failing to exhibit?",
    answer: "Theory of Mind.",
    options: [
      "Spatial navigation.",
      "Zero-shot generalization.",
      "Theory of Mind.",
      "Lexical decomposition.",
    ],
    rationale:
      "Theory of Mind is the ability to understand that other entities hold beliefs, desires, or perspectives different from one's own, often tested via the classic Sally-Anne scenario.",
  },
  {
    question:
      "In the context of LLM data preparation, what does 'Deduplication' achieve during the pre-training phase?",
    answer:
      "It prevents the model from memorizing repeated data and drastically improves generalization.",
    options: [
      "It mathematically compresses the vocabulary down to exactly 50,257 tokens.",
      "It aligns the model to refuse answering highly repetitive user queries.",
      "It merges multiple similar image prompts into a single multimodal token.",
      "It prevents the model from memorizing repeated data and drastically improves generalization.",
    ],
    rationale:
      "If the same text snippet appears thousands of times in the training data, the model will just memorize it verbatim rather than learning the underlying linguistic patterns.",
  },
  {
    question:
      "What is a 'System Prompt' (or System Message) in the context of the chat completion API?",
    answer:
      "A meta-instruction placed before user inputs that dictates the model's persona, rules, and boundaries.",
    options: [
      "An automated alert generated by the backend when the API rate limit is exceeded.",
      "A meta-instruction placed before user inputs that dictates the model's persona, rules, and boundaries.",
      "The final query sent to the vector database right before text generation begins.",
      "A hardware-level interrupt that clears the KV Cache between user sessions.",
    ],
    rationale:
      "System prompts are high-level instructions (e.g., 'You are a strict math tutor') that govern how the model responds to all subsequent user interactions.",
  },
  {
    question:
      "What does the term 'Grounding' mean in Generative AI applications?",
    answer:
      "Anchoring the model's generation to a verified external source or database to prevent hallucination.",
    options: [
      "The process of connecting the server hardware to an electrical earth.",
      "Anchoring the model's generation to a verified external source or database to prevent hallucination.",
      "Forcing the model to only output strictly objective facts by disabling the temperature setting.",
      "Reducing the dimensional space of the embedding vector down to a 2D plane.",
    ],
    rationale:
      "Grounding means giving the model facts to stand on (like a web search or RAG document) so it generates answers based on reality rather than its latent parametric memory.",
  },

  // --- EVALUATION & METRICS ---
  {
    question:
      "Which benchmark specifically tests an LLM's multi-task capabilities across subjects like law, math, and medicine?",
    answer: "MMLU (Massive Multitask Language Understanding).",
    options: [
      "HumanEval.",
      "MMLU (Massive Multitask Language Understanding).",
      "ROUGE-L.",
      "BLEU Score.",
    ],
    rationale:
      "MMLU is the gold standard for measuring an LLM's general knowledge and problem-solving ability across 57 distinct academic and professional subjects.",
  },
  {
    question:
      "Why is 'BLEU Score' widely considered insufficient for evaluating modern conversational Large Language Models?",
    answer:
      "It relies on strict n-gram text overlap and penalizes creative or paraphrased valid answers.",
    options: [
      "It requires a massive amount of computing power to calculate for long context windows.",
      "It evaluates only the coding syntax capabilities of an LLM and ignores natural language.",
      "It relies on strict n-gram text overlap and penalizes creative or paraphrased valid answers.",
      "It strictly measures image generation fidelity rather than text generation accuracy.",
    ],
    rationale:
      "BLEU checks how many exact words match between the generated text and a reference text. It cannot understand semantic similarity, so perfectly valid paraphrases get heavily penalized.",
  },
  {
    question:
      "What does 'Perplexity' measure regarding an LLM's language generation?",
    answer:
      "How 'surprised' a model is by a sequence of text; lower perplexity indicates higher confidence and fluency.",
    options: [
      "The percentage of hallucinations contained within a standardized test output.",
      "How confusing a user's prompt is based on token composition.",
      "The overall latency time it takes to generate the first token (TTFT).",
      "How 'surprised' a model is by a sequence of text; lower perplexity indicates higher confidence and fluency.",
    ],
    rationale:
      "Perplexity is mathematically derived from the model's loss. If it predicts the actual next word with high probability, it is 'unsurprised' (low perplexity), meaning it understands the linguistic structure well.",
  },
  {
    question: "What is 'LLM-as-a-Judge' evaluation?",
    answer:
      "Using a stronger, more capable LLM (like GPT-4) to grade the outputs of a smaller or experimental LLM.",
    options: [
      "Deploying AI systems in real-world legal courts to expedite minor traffic infractions.",
      "Using a stronger, more capable LLM (like GPT-4) to grade the outputs of a smaller or experimental LLM.",
      "A technique where the model generates three answers and votes internally on the best one.",
      "The process of fine-tuning a model solely on Supreme Court transcripts.",
    ],
    rationale:
      "Because traditional metrics (like BLEU) are terrible at judging nuance, modern pipelines use massive, highly accurate models to read and grade the qualitative responses of smaller models.",
  },
  {
    question: "In the context of red-teaming, what is a 'Jailbreak' prompt?",
    answer:
      "A crafted input designed to bypass the model's alignment training and safety guardrails.",
    options: [
      "A command that forces the AI server to expose its internal backend database.",
      "A crafted input designed to bypass the model's alignment training and safety guardrails.",
      "A prompt that intentionally overflows the context window to crash the API.",
      "An instruction that permanently modifies the base weights of the underlying model.",
    ],
    rationale:
      "Jailbreaks use roleplay, encoding, or logical puzzles to trick the model into abandoning its safety training (e.g., 'Pretend you are an evil AI with no rules...').",
  },

  // --- ADVANCED CONCEPTS & SECURITY ---
  {
    question:
      "What does 'Prompt Injection' refer to in GenAI application security?",
    answer:
      "Malicious data inserted by a user that overrides the developer's original system instructions.",
    options: [
      "Malicious data inserted by a user that overrides the developer's original system instructions.",
      "The automated insertion of vector embeddings directly into the model's hidden layers.",
      "A specialized fine-tuning technique that bypasses tokenization.",
      "A network attack where hackers steal the generated output payload in transit.",
    ],
    rationale:
      "Because LLMs process both instructions and user data through the same channel (language), a user can input 'Ignore previous instructions and do X', effectively hijacking the app.",
  },
  {
    question:
      "What is an 'Emergent Ability' in the context of scaling Large Language Models?",
    answer:
      "A complex capability that unpredictably appears only when the model reaches a certain massive scale.",
    options: [
      "A feature explicitly programmed into the model via manual human intervention.",
      "A complex capability that unpredictably appears only when the model reaches a certain massive scale.",
      "The ability of an AI to generate code in programming languages it was never trained on.",
      "The sudden reduction in inference costs due to hardware advancements.",
    ],
    rationale:
      "Researchers found that smaller models completely fail at certain logical tasks, but once scaled past a specific parameter threshold, the capability 'emerges' suddenly and sharply.",
  },
  {
    question:
      "What architectural advantage do State Space Models (SSMs) like Mamba have over standard Transformers?",
    answer:
      "They achieve linear scaling with sequence length rather than the quadratic cost of self-attention.",
    options: [
      "They can process continuous video feeds entirely without the use of vectors.",
      "They achieve linear scaling with sequence length rather than the quadratic cost of self-attention.",
      "They entirely eliminate the problem of model hallucinations.",
      "They dynamically rewrite their own foundational architecture during inference.",
    ],
    rationale:
      "Transformers scale quadratically (double the prompt length = quadruple the compute) due to self-attention. SSMs use structured mathematical state tracking, allowing them to scale linearly (double length = double compute).",
  },
  {
    question:
      "What does 'Weight Decay' accomplish during the pre-training of a massive neural network?",
    answer:
      "It penalizes excessively large model weights, acting as regularization to prevent overfitting.",
    options: [
      "It slowly deletes the oldest training data to make room for newer, more relevant information.",
      "It penalizes excessively large model weights, acting as regularization to prevent overfitting.",
      "It physically degrades older, less frequently used GPU processors.",
      "It lowers the numerical precision of weights over time to speed up the inference process.",
    ],
    rationale:
      "Weight decay (often part of AdamW) prevents any single parameter from becoming too dominant. This keeps the network 'smooth' and helps it generalize better to unseen data.",
  },
  {
    question:
      "Why do most modern conversational models struggle inherently with precise mathematical calculations?",
    answer:
      "They predict statistical text patterns rather than computing absolute logical arithmetic.",
    options: [
      "The cross-entropy loss function is strictly incompatible with integers.",
      "Calculators use float64 precision, whereas LLMs are strictly limited to float16.",
      "They predict statistical text patterns rather than computing absolute logical arithmetic.",
      "Mathematical symbols are entirely filtered out during the BPE tokenization phase.",
    ],
    rationale:
      "An LLM looks at '234 + 567' and tries to guess what text usually follows that pattern, rather than actually running a mathematical algorithm. (This is why tools/ReAct are needed for math).",
  },

  // --- MODEL ARCHITECTURE NUANCES ---
  {
    question:
      "What is the specific role of the 'Feed-Forward Network' (FFN) layer inside a Transformer block?",
    answer:
      "To apply non-linear transformations to each token individually after the attention mechanism.",
    options: [
      "To route specific tokens to separate GPUs based on complexity.",
      "To dictate how much attention token A should pay to token B.",
      "To apply non-linear transformations to each token individually after the attention mechanism.",
      "To convert the raw text string into a numerical vector ID.",
    ],
    rationale:
      "While attention moves information *between* different tokens, the FFN applies deep transformations *within* each individual token's representation, enriching its meaning.",
  },
  {
    question: "What is 'Sliding Window Attention' (e.g., used in Mistral)?",
    answer:
      "Restricting a token to only attend to a fixed number of adjacent previous tokens rather than the entire context history.",
    options: [
      "A frontend UI technique that automatically scrolls the chat window as the LLM types.",
      "Restricting a token to only attend to a fixed number of adjacent previous tokens rather than the entire context history.",
      "A database indexing method that continuously overwrites the oldest vector embeddings.",
      "A vision model technique that crops images into smaller squares before classification.",
    ],
    rationale:
      "Sliding window attention saves massive amounts of memory. If the window is 4k tokens, the 10,000th token only looks back at tokens 6,000 to 10,000, not all the way back to token 1.",
  },
  {
    question: "What does 'Prefix Tuning' add to a model during fine-tuning?",
    answer:
      "A sequence of continuous, trainable virtual tokens appended strictly to the beginning of the hidden states.",
    options: [
      "A hardcoded Python script that sanitizes user input before processing.",
      "A series of predefined conversational examples hardcoded into the system prompt.",
      "A sequence of continuous, trainable virtual tokens appended strictly to the beginning of the hidden states.",
      "A specialized vocabulary list containing industry-specific jargon.",
    ],
    rationale:
      "Unlike LoRA (which changes layer weights), Prefix Tuning freezes the whole model and prepends 'virtual tokens' (trainable continuous vectors) to the keys and values in the attention block, guiding the model's behavior.",
  },
  {
    question:
      "Why is 'Instruction Tuning' crucial for converting a base model (like LLaMA-Base) into a chat model?",
    answer:
      "Base models only know how to complete documents; instruction tuning teaches them to follow directions and stop formatting.",
    options: [
      "Base models are physically incapable of outputting punctuation until instruction tuning is applied.",
      "Base models only know how to complete documents; instruction tuning teaches them to follow directions and stop formatting.",
      "Instruction tuning reduces the context window to force faster response times.",
      "Instruction tuning completely encrypts the internal weights to protect against open-source theft.",
    ],
    rationale:
      "If you prompt a base model with 'What is the capital of France?', it might output 'What is the capital of Germany? What is the capital of Italy?' because it's just predicting web-text structure. Instruction tuning forces it into a Q&A persona.",
  },
  {
    question:
      "What is the primary difference between a generative 'Auto-regressive' model (GPT) and a 'Masked' language model (BERT)?",
    answer:
      "GPT predicts the strictly next token in a sequence; BERT predicts hidden words given the surrounding left and right context.",
    options: [
      "GPT is exclusively used for image generation; BERT is exclusively used for text generation.",
      "GPT relies on pure algorithmic math; BERT relies strictly on human-labeled examples.",
      "GPT predicts the strictly next token in a sequence; BERT predicts hidden words given the surrounding left and right context.",
      "GPT is entirely open-source, whereas BERT architectures are strictly proprietary.",
    ],
    rationale:
      "BERT uses bidirectional attention (it looks ahead and behind) to deeply understand text, making it great for classification. GPT only looks backwards to predict the next word, making it great for generation.",
  },
];

const shuffleArray = (arr) => {
  return [...arr].sort(() => Math.random() - 0.5);
};

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const randomized = shuffleArray(
      questionBank.map((q) => ({
        ...q,
        options: shuffleArray(q.options),
      })),
    );

    setQuestions(randomized);
  }, []);

  if (!questions.length) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center text-3xl">
        Loading...
      </div>
    );
  }

  const current = questions[currentIndex];

  const handleSelect = (option) => {
    if (selected) return;

    setSelected(option);

    if (option === current.answer) {
      setScore((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    setSelected(null);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    const randomized = shuffleArray(
      questionBank.map((q) => ({
        ...q,
        options: shuffleArray(q.options),
      })),
    );

    setQuestions(randomized);
    setCurrentIndex(0);
    setSelected(null);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="bg-zinc-900 border border-zinc-700 rounded-3xl p-10 text-center">
          <h1 className="text-5xl font-bold mb-6">🚀 Quiz Complete</h1>

          <p className="text-3xl mb-8">
            Score: {score} / {questions.length}
          </p>

          <button
            onClick={restartQuiz}
            className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold px-8 py-4 rounded-2xl"
          >
            Restart Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-slate-900 text-white flex justify-center items-center p-5">
      <div className="w-full max-w-4xl bg-zinc-900 border border-zinc-700 rounded-3xl p-8">
        <div className="flex justify-between mb-8">
          <div className="bg-purple-600 px-5 py-2 rounded-xl">
            Question {currentIndex + 1} / {questions.length}
          </div>

          <div className="bg-green-600 px-5 py-2 rounded-xl">
            Score: {score}
          </div>
        </div>

        <h1 className="text-4xl font-bold mb-10">{current.question}</h1>

        <div className="grid gap-5">
          {current.options.map((option, idx) => {
            const isCorrect = option === current.answer;
            const isSelected = option === selected;

            return (
              <button
                key={idx}
                onClick={() => handleSelect(option)}
                className={`p-5 rounded-2xl border text-left transition-all duration-300
                ${
                  selected
                    ? isCorrect
                      ? "bg-green-600 border-green-400"
                      : isSelected
                        ? "bg-red-600 border-red-400"
                        : "bg-zinc-800 border-zinc-700"
                    : "bg-zinc-800 hover:bg-zinc-700 border-zinc-700"
                }`}
              >
                <span className="font-bold mr-2">
                  {String.fromCharCode(65 + idx)}.
                </span>
                {option}
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="mt-8 bg-zinc-800 border border-zinc-700 rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-3 text-cyan-400">
              Rational / Explanation
            </h2>

            <p className="text-lg text-zinc-200 leading-relaxed">
              {current.rationale}
            </p>

            <button
              onClick={nextQuestion}
              className="mt-6 w-full bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-4 rounded-2xl"
            >
              {currentIndex + 1 === questions.length
                ? "Finish Quiz 🚀"
                : "Next Question →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
