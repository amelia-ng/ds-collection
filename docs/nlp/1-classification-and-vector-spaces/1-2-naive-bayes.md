# 1.2. Sentiment Analysis with Naive Bayes

Date: December 26. 2026

## I. Probability Rule

To calculate a probability of a certain event happening, you take the count of that specific event and you divide by the sum of all events. The sum of all probabilities has to equal 1.

<figure markdown="span">
  ![alt text](image-16.png){ width="50%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

To compute the probability of 2 events happening, like "happy" and "positive" in the picture, you would be looking at the intersection, or overlap of events. In this case, red and blue boxes overlap in 3 boxes. So the answer is $\frac{3}{20}$.

<figure markdown="span">
  ![alt text](image-17.png){ width="50%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

## II. Bayes Rule

Conditional probabilities help u s reduce the sample search space. For example, given a specific event already happened, i.e. we know the word is happy:

<figure markdown="span">
  ![alt text](image-18.png){ width="50%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

Then you would only search in the blue circle. The numerator will be the red part and the denominator will be the blue part. This leads to this conclusion:

<figure markdown="span">
  ![alt text](image-19.png){ width="50%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

Substituing the numerator in the right hand side of the first equation, you get the following $c1-w2-r2-i3$. Note that we multiplied by $P$(positive) to make sure we don't change anything. That concludes Bayes Rule which is defined as:

$$
P(X|Y) = \frac{P(Y|X)P(X)}{P(Y)}
$$


## III. Naive Bayes Introduction

To build a classifier, we first start by creating conditional probabilities given the following table:

<figure markdown="span">
  ![alt text](image-20.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

This allows us to compute the following table of probabilities:

<figure markdown="span">
  ![alt text](image-21.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

Once you have the probabilities, you can compute the likelihood score as follows:

<figure markdown="span">
  ![alt text](image-22.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

A score greater than 1 indicates that the class is positive, otherwise it is negative

## IV. Laplacian Smoothing

Sometimes you try to calculate the probability of a word happening after a word by counting the number of times those 2 words showed up 1 after another, divided by the number of times the 1st word appeared. But what if the two words never showed up next to each other in the training corpus? You'll get a probability of 0, and the probability of an entire sequence might go to 0. We can fix this by Laplace Smoothing to avoid probability being 0.

We usually compute the probability of a word given a class as follows:

$$P(w_i | \text{ class}) = \frac{\text{freq}(w_i, \text{ class})}{N_{class}}$$ 

with $class \in \{\text{Positive}, \text{ Negative}\}$. However, if a word does not appear in the training, then it automatically gets a probability of 0. To fix this we add smoothing as follows:

$$P(w_i | \text{ class}) = \frac{\text{freq}(w_i, \text{ class}) + 1}{N_{class} + V}$$

Note that we added a 1 in the numerator, and since thhere are $V$ words to normalize, we add $V$ in the denominator.

- $N_{class}$: frequency of all words in class
- $V$: number of unique words in vocabulary

In this example:

<figure markdown="span">
  ![alt text](image-23.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>


## V. Log Likelihood

Log-likelihoods are just logarithms of the probabilities we're calculating from the last video, but they are more convenient to work with in deep learning and NLP. To compute log-likelihood, we need to get the ratios and use them to compute a score that will allow us to decide whether a tweet is positive or negative. The higher the ratio, the more positive the word is:

<figure markdown="span">
  ![alt text](image-24.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

To do inference, you can compute the following: 

$$\frac{P(pos)}{P(neg)}\prod^m_{i=1} \frac{P(w_i | pos)}{P(w_i | neg)} > 1$$

As $m$ gets larger, we can get numerical flow issues, so we introduce the log, which gives you the following equation"

$$ \log \left( \frac{P(\text{pos})}{P(\text{neg})} \prod_{i=1}^{n} \frac{P(w_i \mid \text{pos})}{P(w_i \mid \text{neg})} \right) \Rightarrow \log \frac{P(\text{pos})}{P(\text{neg})} + \sum_{i=1}^{n} \log \frac{P(w_i \mid \text{pos})}{P(w_i \mid \text{neg})
$$

The first component is called the log prior and the second component is the log likelihood. We further introduce $\lambda$ as follows:

<figure markdown="span">
  ![alt text](image-25.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>
<figure markdown="span">
  ![alt text](image-27.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

Having the $\lambda$ dictionary will help a lot when doing inference. Once you computed the **$\lambda$** dictionary, it becomes straightforward to perform inference:

<figure markdown="span">
  ![alt text](image-26.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

Since 3.3 > 0, we classify the document as positive. If we obtained a negative number, we would classify it as negative.

<figure markdown="span">
  ![alt text](image-28.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

Recap:

<figure markdown="span">
  ![alt text](image-29.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>


## VI. Training Naive Bayes (+ Lab)

To train your Naive Bayes classifier, you have to perform the following steps

1. Get or annotate a dataset with positive and negative tweets
2. Preprocess the tweets
    ```
    process_tweet(tweet) -> [w1, w2, w3,...]
    ```

    - Lowercase
    - Remove punctuation, URLs, names
    - Remove stop words
    - Stemming
    - Tokenize sentences
3. Compute $freq(w, class)$

<figure markdown="span">
  ![alt text](image-30.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

4. Get $P(w | pos), P(w | neg)$. You can use the table above to compute the probabilities

5. Get $\lambda(w)$

$$
\lambda(w) = \log \frac{P(w|pos)}{P(w|neg)}
$$

6. Compute $\log \text{prior} = \log \left( \frac{P(\text{pos})}{P(\text{neg})} \right)$

$$\log \text{prior} = \log \frac{D_{pos}}{D_{neg}}$$

where $D_{pos}$ and $D_{neg}$ correspond to the number of positive an dnegative documents respectively. 

!!! example "Lab"
    [Lab 4: Preprocessing](Labs/lab4_naivebayes.ipynb)

## VII. Testing Naive Bayes

The example shows how you can make a prediction given your $\lambda$ dictionary. In this example, the **log prior** is 0 because we have the same amount of positive and negative documents (i.e., $log 1 = 0$).

<figure markdown="span">
  ![alt text](image-31.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

## VIII. Applications of Naive Bayes

Naive Bayes is applied in author identification, spam filtering, information retrieval, and word disambiguation.

## IX. Naive Bayes Assumption

- Naïve Bayes makes the independence assumption (words in the corpus are independent of one another) 
- Naive Bayes is a very simple model as it doesn't require setting any custom parameters.
- Another issue is that NB also relies on the distribution of the training datasets. A good dataset will conain the same proportion of positive and negative tweets as a random sample would. However, most of the available annotated corpora are artificially balanced.

For example, if you had the following:
<figure markdown="span">
  ![alt text](image-32.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

<figure markdown="span">
  ![alt text](image-33.png){ width="80%" }
  <!-- <figcaption>Optional caption here</figcaption>-->
</figure>

## X. Error Analysis

There are several mistakes that could cause you to misclassify an example or a tweet. For example:

- Removing punctuation
- Removing words
- Word order
- Adversarial attacks (sarcasm, irony, euphemisms)
