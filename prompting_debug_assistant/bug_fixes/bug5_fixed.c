#include <stdio.h>

float divide_numbers(int a, int b) {
    float result = (float)a / b;
    return result;
}

int main(void) {
    int x = 5;
    int y = 2;

    float answer = divide_numbers(x, y);
    printf("%d / %d = %.2f\n", x, y, answer);
    return 0;
}