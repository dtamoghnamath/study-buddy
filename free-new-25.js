// Free-response questions for guides added after the first library (batch 25: statistics, high school, describing data).

Object.assign(FREE_RESPONSE, {
  "graphs-and-distributions": [
    fr(
      "Twenty students scored $3,4,5,5,6,6,6,7,7,7,7,8,8,8,8,8,9,9,10,10$ on a quiz. Group the scores into the bins $[3,5)$, $[5,7)$, $[7,9)$ and $[9,11)$, find the counts, the relative frequencies and the cumulative relative frequencies, and describe the distribution using SOCS.",
      "Counting the scores in each bin: $[3,5)$ contains $3,4$, so $2$ scores. $[5,7)$ contains $5,5,6,6,6$, so $5$. $[7,9)$ contains four $7$s and five $8$s, so $9$. $[9,11)$ contains $9,9,10,10$, so $4$. The counts add to $2+5+9+4=20$.",
      "The relative frequencies are $\\frac{2}{20}=.10$, $\\frac{5}{20}=.25$, $\\frac{9}{20}=.45$ and $\\frac{4}{20}=.20$, which add to $1$. The cumulative relative frequencies are $.10$, $.35$, $.80$ and $1.00$.",
      "**SOCS.** **Shape:** one peak in the $[7,9)$ bin, with the data trailing off on both sides, a little longer on the low side. **Outliers:** none, since all scores lie between $3$ and $10$. **Center:** the median is $7$ (the mean is about $7.05$). **Spread:** the scores range from $3$ to $10$, a range of $7$. With only $20$ values and four bins, the shape description should be tentative.",
    ),
    fr(
      "A data set of $30$ values has $10$ values in the bin $[0,10)$ and $20$ values in the bin $[10,30)$. Explain why drawing bars with heights equal to the counts would be misleading, and how a density histogram fixes it.",
      "If the heights are the counts, the bar for $[10,30)$ is twice as tall as the bar for $[0,10)$. But that bin is also twice as **wide** ($20$ versus $10$), so its tall, wide bar has about four times the area of the other bar, and the eye reads it as holding a much larger share of the data than it does, namely $\\frac{20}{30}$ against $\\frac{10}{30}$.",
      "In a **density histogram** the height is the relative frequency divided by the width, so that the **area** of a bar is the relative frequency. For $[0,10)$: relative frequency $\\frac{10}{30}\\approx .333$, height $\\frac{.333}{10}\\approx .0333$. For $[10,30)$: relative frequency $\\frac{20}{30}\\approx .667$, height $\\frac{.667}{20}\\approx .0333$.",
      "The two heights are equal, which is the right picture: the data are spread evenly over the range $0$ to $30$, about $.0333$ of the data per unit. The areas are $.333$ and $.667$, which add to $1$. Using counts for heights with unequal bins would have suggested a peak that does not exist.",
    ),
  ],
  "percentiles-and-boxplots": [
    fr(
      "Find the five-number summary, the IQR and the outlier fences for the data $11,13,14,15,17,18,19,21,22,60$. Say whether there are outliers, where the whiskers end, and compare the mean and the median.",
      "The data are already sorted, with $n=10$. The median is $\\frac{17+18}{2}=17.5$. The lower half is $11,13,14,15,17$, whose median is $14$, so $Q_1=14$. The upper half is $18,19,21,22,60$, whose median is $21$, so $Q_3=21$. The five-number summary is $11,\\,14,\\,17.5,\\,21,\\,60$.",
      "The IQR is $21-14=7$. The fences are $14-1.5(7)=3.5$ and $21+1.5(7)=31.5$. The value $60$ is above $31.5$, so it is an **outlier**. No value is below $3.5$. The lower whisker ends at $11$, and the upper whisker ends at $22$, the largest value that is not an outlier.",
      "The mean is $\\frac{210}{10}=21$ and the median is $17.5$. The outlier pulls the mean above the median, while the median and the quartiles are not affected by how large the outlier is. This is why the median and IQR are the better summaries for data with outliers.",
    ),
    fr(
      "Class A has five-number summary $45,58,68,80,95$ and class B has $55,64,70,76,90$. Compare the two classes, and say what a boxplot cannot show. Then find the percentile rank of a student who scored $78$ in a class of $40$ where $30$ scores are below $78$ and $2$ equal it.",
      "**Center.** The median of $B$ ($70$) is a little above that of $A$ ($68$). **Spread.** The IQR of $A$ is $80-58=22$ and of $B$ is $76-64=12$, so the scores in $B$ are more consistent. The range is $50$ for $A$ and $35$ for $B$. Class $B$ has a slightly higher typical score and much less variation, but class $A$ has the higher top scores ($95$ versus $90$).",
      "A boxplot cannot show gaps, clusters or several peaks, and it hides the number of values. Two very different distributions can have the same boxplot, so a histogram or dot plot should be used with it to check the shape.",
      "The percentile rank is $\\frac{30+\\frac12(2)}{40}\\times100=\\frac{31}{40}\\times100=77.5$. The student scored higher than about $77.5\\%$ of the class. This is a position in the group, not a percent correct.",
    ),
  ],
  "standard-deviation-and-z-scores": [
    fr(
      "Find the mean, the sum of the squared deviations, and the sample and population standard deviations for $4,8,6,5,3,7$. Explain why the deviations are squared and why the sample formula divides by $n-1$.",
      "The mean is $\\frac{33}{6}=5.5$. The deviations are $-1.5,\\,2.5,\\,0.5,\\,-0.5,\\,-2.5,\\,1.5$, and the squared deviations are $2.25,6.25,0.25,0.25,6.25,2.25$, which add to $17.5$. The sample variance is $\\frac{17.5}{5}=3.5$, so $s=\\sqrt{3.5}\\approx1.87$. The population variance is $\\frac{17.5}{6}\\approx2.92$, so $\\sigma\\approx1.71$.",
      "**Why square?** The plain deviations always add to zero, because $\\sum(x_i-\\bar x)=n\\bar x-n\\bar x=0$, so they cannot measure spread. Squaring makes every term positive, so it can be averaged, and it counts large deviations more heavily. The square root then returns the answer to the original units.",
      "**Why $n-1$?** The sample mean $\\bar x$ is computed from the same data, so the values are on average a little closer to $\\bar x$ than to the true mean $\\mu$. Dividing by $n$ would therefore make the variance too small on average. Dividing by $n-1$ corrects this, and the sample variance becomes an unbiased estimate of the population variance.",
    ),
    fr(
      "A test has mean $70$ and standard deviation $10$. (a) Find the z-score of $90$ and of $58$. (b) If nothing is known about the shape of the distribution, what share of scores must lie between $50$ and $90$? (c) If the scores are bell-shaped, what share lies there, and why are the answers different?",
      "**(a)** $z=\\frac{90-70}{10}=2$ and $z=\\frac{58-70}{10}=-1.2$, so $90$ is two standard deviations above the mean and $58$ is $1.2$ standard deviations below it.",
      "**(b)** The scores from $50$ to $90$ are within $k=2$ standard deviations of the mean. By Chebyshev's inequality, at least $1-\\frac{1}{2^2}=75\\%$ of the scores lie within two standard deviations, whatever the shape.",
      "**(c)** For bell-shaped data the empirical rule says about $95\\%$ lie within two standard deviations. The answers differ because Chebyshev's inequality is a **guaranteed minimum** that must hold for every possible distribution, including very strange ones, while the empirical rule describes the specific bell shape, where the data are concentrated close to the mean. So $75\\%$ is the guarantee and $95\\%$ is what to expect for bell-shaped data.",
    ),
  ],
});
