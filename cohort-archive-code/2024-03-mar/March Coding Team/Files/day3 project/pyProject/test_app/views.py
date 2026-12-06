from django.shortcuts import render
from .forms import contactForm
from .models import contactModel

# Create your views here.
from django.http import HttpResponse

# def home(request):
#     return HttpResponse("Hello, Django!")

# def home(request):
#     return render(request,'pages/home.html')

def home(request):
    if request.method == 'POST':
        submitted_form = contactForm(request.POST)
        if submitted_form.is_valid():
            contactFirstName = submitted_form.cleaned_data['contact_fname']
            contactLastName = submitted_form.cleaned_data['contact_lname']
            contactEmail = submitted_form.cleaned_data['contact_email']
            contactSub = submitted_form.cleaned_data['contact_sub']
            contactMsg = submitted_form.cleaned_data['contact_msg']
            contact_table = contactModel(db_contact_fname=contactFirstName, db_contact_lname=contactLastName, db_contact_email=contactEmail,db_contact_sub=contactSub,  db_contact_msg= contactMsg)
            contact_table.save()
            msg = "Thanks for the information! We will contact you soon!"
            cForm=contactForm()
            return render(request,"pages/home.html",{'contactForm':cForm, 'Message':msg})
    else:
        cForm=contactForm()
        return render(request,"pages/home.html",{'contactForm':cForm})
                

    return render(request,'pages/home.html')

def gallery(request):
    return render(request,'pages/gallery.html')

def login(request):
    return render(request,'pages/login.html')