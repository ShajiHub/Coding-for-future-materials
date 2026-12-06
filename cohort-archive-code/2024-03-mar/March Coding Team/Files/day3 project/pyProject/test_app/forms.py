from django import forms


class contactForm(forms.Form):
    contact_fname = forms.CharField(label_suffix="", label="First name",widget=forms.TextInput(attrs={'placeholder':'Enter your First name...','class':'form-control p-2 mt-3 mb-3','style':'width:800px; margin:auto;'}))
    contact_lname = forms.CharField(label_suffix="", label=" Last name",widget=forms.TextInput(attrs={'placeholder':'Enter your Last name...','class':'form-control p-2 mt-3 mb-3','style':'width:800px; margin:auto;'}))
    contact_email = forms.CharField(label_suffix="", label="Email", widget=forms.EmailInput(attrs={'placeholder':'Enter your Email...','class':'form-control p-2 mt-3 mb-3','style':'width:800px; margin:auto;'}))
    contact_sub = forms.CharField(label_suffix="", label="Sub",widget=forms.TextInput(attrs={'placeholder':'Enter Sub...','class':'form-control p-2 mt-3 mb-3','style':'width:800px; margin:auto;'}))
    contact_msg = forms.CharField(label_suffix="",label="Msg", widget=forms.Textarea(attrs={'placeholder':'Enter Sub...','cols':'100', 'rows':'5','class':'form-control p-2 mt-3 mb-3','style':'width:800px; margin:auto;'}))

# class contactForm(forms.Form):
#     contact_fname = forms.CharField(max_length=50, label="Enter your First name")
#     contact_lname = forms.CharField(max_length=50, label="Enter your Last name")
#     contact_email = forms.CharField(max_length=80, label="Enter your Email", widget=forms.EmailInput)
#     contact_sub = forms.CharField(max_length=50, label="Enter Sub")
#     contact_msg = forms.CharField(max_length=500,label="Type your msg...", widget=forms.Textarea(attrs={'cols':'100', 'rows':'5'}))