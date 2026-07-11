PROVIDERS = [
    {
        "id": "aws",
        "name": "AWS",
        "sources": [
            {
                "stream": "Security",
                "url": "https://aws.amazon.com/blogs/security/feed/",
            },
            {
                "stream": "Migration",
                "url": "https://aws.amazon.com/blogs/migration-and-modernization/feed/",
            },
            {
                "stream": "Storage",
                "url": "https://aws.amazon.com/blogs/storage/feed/",
            },
            {
                "stream": "AI & Machine Learning",
                "url": "https://aws.amazon.com/blogs/machine-learning/feed/",
            },
        ],
    },
    {
        "id": "azure",
        "name": "Azure",
        "sources": [
            {
                "stream": "Security",
                "url": "https://azure.microsoft.com/en-us/blog/feed/",
                "auto_classify": True,
            },
            {
                "stream": "Migration",
                "url": "https://azure.microsoft.com/en-us/blog/feed/",
                "auto_classify": True,
            },
            {
                "stream": "Storage",
                "url": "https://azure.microsoft.com/en-us/blog/feed/",
                "auto_classify": True,
            },
            {
                "stream": "AI & Machine Learning",
                "url": "https://azure.microsoft.com/en-us/blog/feed/",
                "auto_classify": True,
            },
        ],
    },
    {
        "id": "gcp",
        "name": "Google Cloud",
        "sources": [
            {
                "stream": "Security",
                "url": "https://cloudblog.withgoogle.com/rss/",
                "auto_classify": True,
            },
            {
                "stream": "Migration",
                "url": "https://cloudblog.withgoogle.com/rss/",
                "auto_classify": True,
            },
            {
                "stream": "Storage",
                "url": "https://cloudblog.withgoogle.com/rss/",
                "auto_classify": True,
            },
            {
                "stream": "AI & Machine Learning",
                "url": "https://cloudblog.withgoogle.com/rss/",
                "auto_classify": True,
            },
        ],
    },
    {
    "id": "oci",
    "name": "Oracle Cloud",
    "sources": [
        {
            "stream": "Security",
            "url": "https://blogs.oracle.com/cloud-infrastructure/feed",
            "auto_classify": True,
        },
        {
            "stream": "Migration",
            "url": "https://blogs.oracle.com/cloud-infrastructure/feed",
            "auto_classify": True,
        },
        {
            "stream": "Storage",
            "url": "https://blogs.oracle.com/cloud-infrastructure/feed",
            "auto_classify": True,
        },
        {
            "stream": "AI & Machine Learning",
            "url": "https://blogs.oracle.com/cloud-infrastructure/feed",
            "auto_classify": True,
        },
    ],
},
]