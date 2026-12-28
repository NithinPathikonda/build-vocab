# AI and machine learning

## Building with language models

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
LLM | Large language model that works with text | "the thing behind chatbots" | Use an LLM to classify support tickets into five categories.
Token | Chunk of text a model reads and bills by | "why does it cost so much?" | Estimate tokens and cost per request.
Embedding | Numbers representing meaning | "find similar ones" | Create embeddings for each article to find related ones.
Semantic search | Search by meaning | "search that understands" | Add semantic search combined with keyword search.
RAG | Fetching documents to answer from | "chat with my PDFs" | Build RAG over these PDFs with citations.
Chunking | Splitting documents for retrieval | "it misses things; break text into smaller pieces" | Chunk by heading, with a small overlap.
Reranking | Reordering results by relevance | "wrong results on top" | Add a reranking step after retrieval.
Fine-tuning | Further training on your examples | "train it on my data" | Would fine-tuning help, or are prompting and RAG enough?
Tool use | Model calls functions you define | "let it do things" | Give the assistant a tool to check order status.
Agent | Model working in a loop with tools | "AI that does the work" | Build an agent with three tools and a step limit.
Structured output | Reply that fits a schema | "give me clean JSON" | Use structured output with this JSON schema.
Temperature | How varied the sampling is | "more creative" | If the model supports it, use a low temperature for extraction.
Streaming | Showing output as it's generated | "typing effect" | Stream the response to the page.
Prompt caching | Reusing repeated prompt text cheaply | "same instructions each time" | Use prompt caching for the long system prompt.
Guardrails | Limits on inputs and outputs | "don't let it say bad things; stop the chatbot from saying unsafe things" | Add guardrails for off-topic and unsafe requests.
Human in the loop | A person approves key steps | "ask me first" | Keep a human in the loop before any email is sent.
Evals | Repeatable tests of AI quality | "is it getting better?" | Build an eval set of 50 real cases with pass criteria.
LLM as judge | A model scoring outputs | "grade the answers" | Use an LLM as judge with a rubric, and check it against my own scores.
Multimodal | Handles images or audio as well as text | "it should see pictures" | Use a multimodal model to read receipts.

## Machine learning

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Supervised learning | Learning from labeled examples | "teach with answers" | Train a supervised model to predict churn.
Unsupervised learning | Finding patterns without labels | "group them for me" | Use unsupervised learning to segment customers.
Reinforcement learning | Learning from rewards | "learn by playing" | Train a reinforcement learning agent for this simple game.
Classification | Predicting a category | "spam or not" | Treat this as binary classification.
Regression model | Predicting a number | "guess the price" | Fit a regression model for house prices.
Clustering | Grouping similar items | "find types" | Cluster these users and describe each group.
Feature | An input the model uses | "which columns matter" | Suggest features and explain each.
Label | The right answer in training data | "tag the data" | Write labeling guidelines with examples.
Train/validation/test split | Separate data for learning and checking | "how do I test it?" | Split by date so the test set is in the future.
Overfitting | Memorizing rather than learning | "great in training, bad in real life" | Check for overfitting and suggest regularization.
Data leakage | Answers sneaking into the inputs | "too good to be true" | Check for data leakage.
Baseline | Simple result to beat | "is this any good?" | Start with a simple baseline.
Precision | Share of flagged items that are right | "too many false alarms" | Optimize for precision.
Recall | Share of real cases found | "it misses some" | Optimize for recall at 90% precision.
Confusion matrix | Table of right and wrong predictions | "where does it fail?" | Show the confusion matrix and discuss the worst cell.
Hyperparameter | Setting chosen before training | "tune it" | Tune hyperparameters with cross-validation.
Inference | Running a trained model | "using the model" | Reduce inference cost and latency.
Neural network | Layers of learned connections | "deep learning" | Is a neural network justified, or would gradient boosting do?
Computer vision | Understanding images | "detect faces in photos" | Use computer vision to count cars in this image.
Bias | Systematic unfairness or error | "is it fair?" | Compare error rates across groups to check for bias.
