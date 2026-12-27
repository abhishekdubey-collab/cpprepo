#include <stdio.h>

int main(void) {
    char name[64];
    printf("What is your name? ");
    if (scanf("%63s", name) == 1) {
        printf("\nHello, %s! Welcome to C programming.\n", name);
    }
    return 0;
}
