// #include <bits/stdc++.h>
// using namespace std;
// int main()
// {
//     int arr1[] = {2, 5, 6, 8, 4};
//     cout << "enter the taregt:";
//     int target;
//     int n = 5;
//     cin >> target;
//     // broot:-
//     for (int i = 0; i < n; i++)
//     {
//         for (int j = 0; j < n; j++)
//         {
//             if (i == j)
//             {
//             }
//             else if ((arr1[i] + arr1[j]) == target)
//             {
//                 cout << "The pair is: " << arr1[i] << " and " << arr1[j] << endl;
//                 return 0;
//             }
//         }
//     }
//     cout << "No pair found" << endl;
//     return 1;
// }

//better approach using mapping
#include <bits/stdc++.h>
using namespace std;
int main()
{
    int arr1[] = {2, 5, 6, 8, 4};
    cout << "enter the target:";
    int target;
    int n = 5;
    cin >> target;
    map<int, int> hash;
    for (int i = 0; i < n; i++)
    {
        int a = arr1[i];
        int sum = target - a;
        if (hash.find(sum) != hash.end())
        {
            cout << "yes";
            return 1;
        }
        hash[a] = i;
    }
    cout << "no";
    return 0;
}