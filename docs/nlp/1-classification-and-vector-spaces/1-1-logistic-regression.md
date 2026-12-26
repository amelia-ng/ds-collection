# 1.1. Sentiment Analysis with Logistic Regression
Date: December 15, 2026

## I. Supervised ML & Sentiment Analysis

In supervised ML, you usually have an input $X$, which goes into your prediction function to get your $\hat Y$. You can then compare your prediction with the true value $Y$. This gives you your **cost**, which you use to update the parameters $\theta$.

<figure markdown="span">
  ![alt text](image.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

To perform sentiment analysis on a tweet, you first have to represent the text as **features (X)**. You then train your **logistic regression classifier**, and afterward, you can use it to classify the text.

<figure markdown="span">
  ![alt text](image-1.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

Note that in this case, you either classify **1** for a positive sentiment or **0** for a negative sentiment.

## II. Vocabulary & Feature Extraction

Give a tweet, or some text, you can represent it as a vector of dimension **V**, where **V** corresponds to your vocabulary size. If you had the tweet *"I am happy because I am learning NLP"*, then you would put a **1** in the corresponding index for any word in the tweet, and a **0** otherwise.

<figure markdown="span">
  ![alt text](image-2.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

As you can see, as **V** gets larger, the vector becomes more sparse. Furthermore, we end up having many more features and end up training $\theta V$ parameters. This could result in larger training time, and larger prediction time.

## III. Feature Extraction with Frequency

Given a corpus with positive and negative tweets as follows:

<figure markdown="span">
![alt text](image-3.png) {width = "80%"}
</figure>

You have to encode each tweet as a vector. Previously, this vector was of dimension $V$. Now, you will represent it with a vector of dimension 3. To do so, you have to create a dictionary to map the word, and then the class it appeared in its corresponding class

<figure markdown="span">
  ![alt text](image-4.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>
We call this dictionary `freqs`. In the table above, you can see how words like *happy* or *sad* tend to take clear sides, while other words like *I*, *am* tend to be more neutral. Given this dictionary and the tweet *'I am sad, I am not learning NLP"*, you can create a vector corresponding to the features as follows:

<figure markdown="span">
  ![alt text](image-5.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

To encode the negative features, you can do the same thing:

<figure markdown="span">
  ![alt text](image-6.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

Hence, you end up getting the following feature vector: **[1, 8, 11]**, in which **1** is the bias, **8** the positive features, and **11** the negative features.


## IV. Preprocessing

When preprocessingg, you have to perform the following:

1. Eliminate handles and URLs.
2. Tokenize the string into words.
3. Remove stop words like "and, is, a, on, etc"
4. Perform stemming - convert every word to its stem. For example: *dancer, dancing, danced* all become *danc*. You can use Porter stemmer to handle this.
5. Convert all your words to lowercase.

For example, the following tweet:

!!! quote "" 
    @YMourri and @AndrewNg are tuning a GREAT AI model at https://deeplearning.ai!!!

After preprocessing becomes:

<figure markdown="span">
  ![alt text](image-7.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

Hence, you can see how we eliminated handles, tokenized it into words,
removed stop words, performed stemming, and converted everything to lowercase.

!!! example "Lab"
    [Lab 1: Preprocessing](Labs/lab1_preprocessing.ipynb)

## V. Putting it all together

Overall, you start with a given text, perform preprocessing, then feature extraction to convert text into numerical representation as follows:

![alt text](image-8.png)

Your $X$ becomes a dimension $(m, 3)$ as follows:

![alt text](image-9.png)

When implementing it with code, it becomes as follows:

![alt text](image-10.png)

You can see in the last step you are storing the extracted features as rows in your **X** matrix, and you have **m** of these examples.

!!! example "Lab"
    [Lab 2: Building and Visualizing Frequencies](Labs/lab2_frequencies.ipynb)

## VI. Logistics Regression

### 1. Overview

Logistics regression makes use of the ==sigmoid function==, which outputs a probability between **0 and 1**. The sigmoid function with some weight parameter $\theta$ and some input $\mathbf{x}^{(i)}$ is defined as follows:

![alt text](image-11.png)

- As $\theta^Tx^{(i)}$ gets smaller and smaller (approaching $-\infty$), the denominator of the sigmoid function gets larger, making $h(x^{(i)}, \theta)$ approach **0**.
- As $\theta^Tx^{(i)}$ gets larger (approaching $+\infty$), the denominator of the sigmoid function gets smaller, making $h(x^{(i)}, \theta)$ approach **1**.

Now, given a tweet, you can transform it into a vector and run it through the sigmoid function to get a prediction, as follows:

![alt text](image-12.png)

In this example, the preprocessed tweet `[tun, ai, great, model]` is represented as a feature vector $x^{(i)} = [1, 3476, 245]$, and when multiplied by the parameter vector $\theta = [0.00003, 0.00150, -0.00120]$, the model predicts a high positive probability $h(x^{(i)}, \theta) \approx 1$, indicating that the tweet has a **positive** sentiment.

### 2. Training

Following previous graphs in VI.1, you initialize your parameter $\theta$, which you can use in your sigmoid. You can compute the gradient that you will use to update $\theta$, and then calculate the cost. Keep doing so until it is good enough. The gradient allows us to learn what $\theta$ so that we can predict accurately. 

Usually, you keep training until the cost converges. The cost plot would similar to the "Cost-Iteration" graph above.

!!! example "Lab"
    [Lab 3: Visualizing Tweets and the Logistic Regression Models](Labs/lab3_visualizing.ipynb)

### 3. Testing

To test your model, you would run a subset of your data (the validation set) on your trained model to get predictions. The predictions are the outputs of the sigmoid functions.

If the output is $\ge 0.5$, you would assign it to the positive class (1), otherwise it is negative class (0).

![alt text](image-13.png)

Typically, your dataset **X** is split into 3 parts: X_train, X_val, X_test. The exact proportion depends on the dataset size, but a common split is 80/10/10. To compute accuracy, we use the following equations:

![alt text](image-14.png)

In other words, we iterate over all of our $m$ validation examples. For every prediction, if the predicted label equals the true label, add 1 to our count, then divide the total by $m$.

### 4. Cost function

The logistic regression cost function is defined as:

$$
J(\theta) = -\frac{1}{m} \sum_{i=1}^m \left[ y^{(i)}\log h(x^{(i)}, \theta) + (1 - y^{(i)})\log (1-h(x^{(i)}, \theta)) \right]
$$


If $y^{(i)} = 1$ and your model predicts something close to 0, the cost becomes extremely large (approaching $\theta$), and vice versa. The goal is to ==minimize== this cost $J(\theta)$. 

![alt text](image-15.png)

**Math Derivation**

Let's define the likelihood of the dataset as:

$$
L(\theta) = \prod_{i=1}^{m} h(\theta, x^{(i)})^{y^{(i)}} \left(1 - h(\theta, x^{(i)})\right)^{1 - y^{(i)}}
$$

This product combines all example, if any example is classified incorrectly, it drives the entire likelihood closer to zero. To simplify the product, we take the log both side ==(log-likelihood)==:

$$
\log L(\theta) = \sum_{i=1}^{m} \left[ y^{(i)} \log h(x^{(i)}, \theta) + (1 - y^{(i)}) \log\left(1 - h(x^{(i)}, \theta)\right) \right]
$$

We then ==negate== and ==average== it to obtain the cost function:

$$
J(\theta) = -\frac{1}{m} \log L(\theta)= -\frac{1}{m} \sum_{i=1}^{m} \left[ y^{(i)} \log h(x^{(i)}, \theta) + (1 - y^{(i)}) \log\left(1 - h(x^{(i)}, \theta)\right) \right]
$$

In **vectorized form**:

$$
J(\theta) = \frac{1}{m} \left( -y^T \log(h) - (1 - y)^T \log(1 - h) \right)
$$

This function penalizes incorrect predictions heavily, ensuring that as $h(x^{(i)}, \theta)$ approaches the true label $y^{(i)}$, the cost $J(\theta)$ approaches zero.

### 5. Gradient Descent


The update rule is: $\text{Repeat} \left\{ \theta_j := \theta_j - \alpha \frac{\partial}{\partial \theta_j} J(\theta) \right\}$ for all $j$.

By taking the partial derivative \(\frac{\partial}{\partial \theta_j} J(\theta)\) of the logistic cost function simplifies into \(\frac{1}{m} \sum_{i=1}^{m} \left( h(x^{(i)}, \theta) - y^{(i)} \right) x_j^{(i)}\), which is plugged directly into the gradient descent update rule, we obtain:

$$
\text{Repeat} \left\{ \theta_j := \theta_j - \alpha \frac{1}{m} \sum_{i=1}^{m} \left( h(x^{(i)}, \theta) - y^{(i)} \right) x_j^{(i)} \right\}
$$

 
**In vector form**: 

$$
 \theta := \theta - \frac{\alpha}{m} X^T \left( H(X, \theta) - Y \right)
$$


**Detailed Steps**:

==Step 1==: Derivation of the Sigmoid Function

Start with: $h(x) = \frac{1}{1 + e^{-x}}$

Derivative: $h'(x) = h(x)(1-h(x))$

==Step 2==: Derivative of $h(x^{(1)}, \theta)$ w.r.t. $\theta_j$

Using the chain rule: 

$$\frac{\partial}{\partial \theta_j} h(x^{(i)}, \theta) = h(x^{(i)}, \theta) \left( 1 - h(x^{(i)}, \theta) \right) x_j^{(i)}$$


==Full Derivative of Cost Function==

Logistic regression cost:

$$
J(\theta) = -\frac{1}{m} \sum_{i=1}^{m} \left[ y^{(i)} \log h(x^{(i)}, \theta) + (1 - y^{(i)}) \log\left(1 - h(x^{(i)}, \theta)\right) \right]
$$

Differentiate w.r.t. $\theta_j$:

$$
\frac{\partial}{\partial \theta_j} J(\theta) = \frac{1}{m} \sum_{i=1}^{m} \left( h(x^{(i)}, \theta) - y^{(i)} \right) x_j^{(i)}
$$







______

*Source: DeepLearning.AI, NLP Specialization, Course 1, Week 1.*

